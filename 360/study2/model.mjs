// 4 × 7 m physical room; the modeled walking corridor is inset from walls.
export const PHYSICAL_ROOM = Object.freeze({ minX: -3.5, maxX: 3.5, minZ: -2, maxZ: 2 });
export const ARENA = Object.freeze({ minX: -3, maxX: 3, minZ: -1.4, maxZ: 1.4 });
export const CYLINDER_RADIUS = 0.25;
export const BODY_RADIUS = 0.28;
export const SAFETY_MARGIN = 0.15;
export const START = Object.freeze({ x: -2.5, z: 0, heading: 0 });
export const GOAL = Object.freeze({ x: 2.5, z: 0 });

export function initialScene() {
  return {
    player: { ...START }, start: { ...START }, goal: { ...GOAL }, moving: false,
    obstacles: [
      { id: 'O1', x: -1.55, z: -.2, color: '#1989f7', moving: false },
      { id: 'O2', x: .45, z: .5, color: '#1989f7', moving: false },
      { id: 'O3', x: -.15, z: -.7, color: '#1989f7', moving: true, homeX: -.15, homeZ: -.7,
        axisX: 0, axisZ: 1, travel: 1.00, sign: 1, speed: .7, phase: 0 },
    ],
  };
}

export function wrapRadians(a) { return Math.atan2(Math.sin(a), Math.cos(a)); }
export function range(a, b) { return Math.hypot(a.x - b.x, a.z - b.z); }
export function bearing(from, to) { return Math.atan2(to.x - from.x, to.z - from.z); }
export function relativeBearing(player, target) { return wrapRadians(bearing(player, target) - player.heading); }
export function clockHour(player, target) {
  const hour = ((Math.round(relativeBearing(player, target) / (Math.PI / 6)) % 12) + 12) % 12;
  return hour || 12;
}
export function obstaclePosition(obstacle, seconds, movingEnabled) {
  if (!obstacle.moving || !movingEnabled) return { ...obstacle };
  const progress = (1 - Math.cos(seconds * obstacle.speed + obstacle.phase)) / 2;
  const offset = (obstacle.sign ?? 1) * obstacle.travel * progress;
  return { ...obstacle, x: obstacle.homeX + (obstacle.axisX ?? 1) * offset,
    z: (obstacle.homeZ ?? obstacle.z) + (obstacle.axisZ ?? 0) * offset };
}
export function currentObstacles(scene, seconds) {
  return scene.obstacles.map(o => ({ ...obstaclePosition(o, seconds, scene.moving),
    color: o.moving && scene.moving ? '#f4b02a' : '#1989f7' }));
}

// Layout coordinates use a room corner as origin; the browser canvas uses its
// centre. Each preview has exactly three cylinders. The motion switch
// changes only the designated mover's behavior, not its starting position.
export function sceneFromLayout(template) {
  if (template.obstacles.length !== 3 || template.obstacles.filter(o => o.motion).length !== 1) {
    throw new Error(`Layout ${template.id} must have three cylinders and one movable cylinder`);
  }
  const point = pair => ({ x: pair[0] - 3.5, z: pair[1] - 2 });
  const start = point(template.start), goal = point(template.goal.center);
  const heading = wrapRadians(template.start_facing_deg * Math.PI / 180);
  const obstacles = template.obstacles.map((o, i) => ({
    id: `O${i + 1}`, ...point(o.center), color: '#1989f7', moving: Boolean(o.motion),
    homeX: o.center[0] - 3.5, homeZ: o.center[1] - 2,
    axisX: o.motion?.axis[0] ?? 0, axisZ: o.motion?.axis[1] ?? 0,
    travel: o.motion?.travel_m ?? 0, sign: o.motion?.sign ?? 1,
    speed: o.motion?.speed_rad_s ?? 0,
    phase: o.motion?.phase_rad ?? 0,
  }));
  return { player: { ...start, heading }, start: { ...start, heading }, goal,
    goalRadius: template.goal.radius, moving: false, obstacles, layoutId: template.id };
}

function rayClearance(player, obstacles, heading, maxRange) {
  const dx = Math.sin(heading), dz = Math.cos(heading);
  let hit = maxRange;
  for (const boundary of [
    dx > 0 ? (ARENA.maxX - BODY_RADIUS - SAFETY_MARGIN - player.x) / dx : Infinity,
    dx < 0 ? (ARENA.minX + BODY_RADIUS + SAFETY_MARGIN - player.x) / dx : Infinity,
    dz > 0 ? (ARENA.maxZ - BODY_RADIUS - SAFETY_MARGIN - player.z) / dz : Infinity,
    dz < 0 ? (ARENA.minZ + BODY_RADIUS + SAFETY_MARGIN - player.z) / dz : Infinity,
  ]) if (boundary >= 0) hit = Math.min(hit, boundary);
  for (const obstacle of obstacles) {
    const ox = obstacle.x - player.x, oz = obstacle.z - player.z;
    const along = ox * dx + oz * dz;
    const lateral2 = ox * ox + oz * oz - along * along;
    const radius = BODY_RADIUS + CYLINDER_RADIUS + SAFETY_MARGIN;
    if (lateral2 <= radius * radius && along >= -radius) {
      hit = Math.min(hit, Math.max(0, along - Math.sqrt(Math.max(0, radius * radius - lateral2))));
    }
  }
  return Math.max(0, hit);
}

// Hu et al.'s local rule: a 59-degree forward field, a 7-point moving average,
// then the direction of greatest traversable distance. Ground truth replaces
// their depth-image ground detector in this virtual rehearsal.
export function localPathCue(player, obstacles, maxRange = 3.5) {
  const samples = Array.from({ length: 61 }, (_, i) => ({
    angle: (i * 59 / 60 - 29.5) * Math.PI / 180,
    clearance: rayClearance(player, obstacles, player.heading + (i * 59 / 60 - 29.5) * Math.PI / 180, maxRange),
  }));
  const smoothed = samples.map((sample, i) => ({ ...sample,
    smooth: samples.slice(Math.max(0, i - 3), Math.min(samples.length, i + 4))
      .reduce((sum, item) => sum + item.clearance, 0) /
      (Math.min(samples.length, i + 4) - Math.max(0, i - 3)),
  }));
  const best = smoothed.reduce((winner, sample) => sample.smooth > winner.smooth + 1e-6 ||
    (Math.abs(sample.smooth - winner.smooth) <= 1e-6 && Math.abs(sample.angle) < Math.abs(winner.angle)) ? sample : winner);
  return { angle: best.angle, clearance: best.smooth,
    ahead: rayClearance(player, obstacles, player.heading, maxRange), curve: smoothed };
}

export function huSoundParameters(path) {
  const angle = Math.max(-30, Math.min(30, path.angle * 180 / Math.PI));
  const deviation = Math.abs(angle);
  // In the short VR corridor, suppress guidance only when the maximum local
  // opening is shorter than the body's planning clearance (0.68 m). The
  // published drop intervals still clamp at their 1.5 m minimum key.
  const usable = path.clearance >= BODY_RADIUS + CYLINDER_RADIUS + SAFETY_MARGIN;
  const loudnessKeys = [[0, -70], [5, -70], [10, -20], [30, 0]];
  let fluteDb = 0;
  for (let i = 1; i < loudnessKeys.length; i++) {
    if (deviation <= loudnessKeys[i][0]) {
      const [a, va] = loudnessKeys[i - 1], [b, vb] = loudnessKeys[i];
      fluteDb = va + (vb - va) * (deviation - a) / (b - a); break;
    }
  }
  const distance = Math.max(1.5, Math.min(3.5, path.ahead));
  const dropSeconds = distance <= 2 ? 0.5 + (distance - 1.5) : 1 + (distance - 2) / 1.5;
  return { apparentAngle: path.angle * 3, fluteHz: 440 * 2 ** (deviation / 30),
    fluteDb, dropSeconds, fluteActive: usable && deviation >= 10,
    dropActive: usable && deviation < 10,
    dropDb: deviation <= 5 ? 0 : -70 * (deviation - 5) / 5 };
}

export function proximityTargets(player, obstacles, maxSurfaceDistance = 1) {
  return obstacles.map(o => ({ ...o, surfaceDistance: Math.max(0, range(player, o) - CYLINDER_RADIUS - BODY_RADIUS) }))
    .filter(o => o.surfaceDistance <= maxSurfaceDistance)
    .sort((a, b) => a.surfaceDistance - b.surfaceDistance);
}

export function warningInterval(surfaceDistance) {
  const proximity = 1 - Math.max(0, Math.min(1, surfaceDistance));
  return 1.2 + (0.11 - 1.2) * proximity ** 2;
}

export function segmentClear(a, b, obstacles, clearance = BODY_RADIUS + CYLINDER_RADIUS + SAFETY_MARGIN) {
  const vx = b.x - a.x, vz = b.z - a.z, length2 = vx * vx + vz * vz || 1;
  return obstacles.every(o => {
    const t = Math.max(0, Math.min(1, ((o.x - a.x) * vx + (o.z - a.z) * vz) / length2));
    return Math.hypot(o.x - (a.x + vx * t), o.z - (a.z + vz * t)) >= clearance;
  });
}

// The same eight-candidate visibility graph used by the Quest rehearsal.
// It avoids choosing an obstacle-free route outside the narrowed corridor.
export function planRoute(player, goal, obstacles) {
  const margin = BODY_RADIUS + SAFETY_MARGIN;
  const inside = p => p.x >= ARENA.minX + margin && p.x <= ARENA.maxX - margin &&
    p.z >= ARENA.minZ + margin && p.z <= ARENA.maxZ - margin;
  if (!inside(player) || !inside(goal)) return [];
  if (segmentClear(player, goal, obstacles)) return [{ ...goal }];
  const nodes = [player, goal], offset = BODY_RADIUS + CYLINDER_RADIUS + SAFETY_MARGIN + .25;
  for (const obstacle of obstacles) for (const dx of [-1, 0, 1]) for (const dz of [-1, 0, 1]) {
    if (!dx && !dz) continue;
    const candidate = { x: obstacle.x + dx * offset, z: obstacle.z + dz * offset };
    if (inside(candidate) && obstacles.every(other => range(candidate, other) >=
      BODY_RADIUS + CYLINDER_RADIUS + SAFETY_MARGIN)) nodes.push(candidate);
  }
  const cost = nodes.map((_, i) => i ? Infinity : 0);
  const previous = nodes.map(() => -1), closed = nodes.map(() => false);
  for (let step = 0; step < nodes.length; step++) {
    let current = -1;
    for (let i = 0; i < nodes.length; i++)
      if (!closed[i] && (current < 0 || cost[i] < cost[current])) current = i;
    if (current < 0 || !Number.isFinite(cost[current]) || current === 1) break;
    closed[current] = true;
    for (let next = 1; next < nodes.length; next++) {
      if (closed[next] || !segmentClear(nodes[current], nodes[next], obstacles)) continue;
      const nextCost = cost[current] + range(nodes[current], nodes[next]);
      if (nextCost + .0001 < cost[next]) { cost[next] = nextCost; previous[next] = current; }
    }
  }
  if (previous[1] < 0) return [];
  const path = [goal];
  for (let index = previous[1]; index > 0; index = previous[index]) path.unshift(nodes[index]);
  return path;
}
