// Browser rehearsal schedule, matching the Quest's provisional block order.
// The grid is three longitudinal bands by three lateral lanes.
import { planRoute, segmentClear, range } from './model.mjs';
export const END_A = Object.freeze([1, 2]);
export const END_B = Object.freeze([6, 2]);
export const GRID_COLUMNS = Object.freeze([1.95, 3.5, 5.05]);
export const GRID_LANES = Object.freeze([1.3, 2, 2.7]);
export const MODE_ORDERS = Object.freeze([
  ['warning', 'chime', 'clock'], ['warning', 'clock', 'chime'],
  ['chime', 'warning', 'clock'], ['chime', 'clock', 'warning'],
  ['clock', 'warning', 'chime'], ['clock', 'chime', 'warning'],
]);
const CORE_MOVING_FIRST = Object.freeze([
  [false, true, false], [true, false, false],
  [false, false, true], [true, true, false],
  [false, true, true], [true, false, true],
]);
// Exactly one central obstacle and at most two in any lateral lane.
const ROW_PATTERNS = Object.freeze([
  [0, 1, 2], [2, 1, 0], [1, 0, 2], [1, 2, 0],
  [0, 2, 1], [2, 0, 1], [0, 1, 0], [2, 1, 2],
]);

function orderIndex(participant) {
  return participant === 1 ? 0 : participant === 2 ? 3 : (participant - 3) % MODE_ORDERS.length;
}

function movingFirst(participant, index, position) {
  const mode = MODE_ORDERS[index][position];
  if (participant === 1) return mode !== 'clock';
  if (participant === 2) return mode === 'clock';
  const repeat = Math.floor((participant - 3) / MODE_ORDERS.length);
  const base = CORE_MOVING_FIRST[index][position];
  return repeat === 1 ? !base : base;
}

function fraction(seed) {
  let x = seed >>> 0;
  x ^= x >>> 16; x = Math.imul(x, 0x7feb352d);
  x ^= x >>> 15; x = Math.imul(x, 0x846ca68b);
  x ^= x >>> 16;
  return (x & 0xffffff) / 16777216;
}

const TRAVEL = 1.00, SPEED = .7, MIN_CENTER_GAP = 1.3;
function movingPoint(center, axis, sign, phase) {
  const progress = (1 - Math.cos(phase)) / 2;
  return [center[0] + axis[0] * sign * TRAVEL * progress,
    center[1] + axis[1] * sign * TRAVEL * progress];
}
function motionClear(obstacles, mover, axis, sign) {
  const center = obstacles[mover].center;
  const a = center;
  const b = [center[0] + axis[0] * sign * TRAVEL, center[1] + axis[1] * sign * TRAVEL];
  if ([a, b].some(p => p[0] < .75 || p[0] > 6.25 || p[1] < .85 || p[1] > 3.15)) return false;
  const vx = b[0] - a[0], vy = b[1] - a[1], length2 = vx * vx + vy * vy;
  return obstacles.every((other, index) => {
    if (index === mover) return true;
    const p = other.center;
    const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / length2));
    return Math.hypot(p[0] - (a[0] + vx * t), p[1] - (a[1] + vy * t)) + .0001 >= MIN_CENTER_GAP;
  });
}
function routeClear(obstacles, mover, axis, sign, forward) {
  const from = forward ? END_A : END_B, to = forward ? END_B : END_A;
  const point = pair => ({ x: pair[0] - 3.5, z: pair[1] - 2 });
  const start = point(from), goal = point(to);
  for (let step = 0; step <= 16; step++) {
    const phase = step * Math.PI / 8;
    const positions = obstacles.map((o, index) =>
      point(index === mover ? movingPoint(o.center, axis, sign, phase) : o.center));
    const route = planRoute(start, goal, positions);
    if (!route.length || range(route.at(-1), goal) > .55) return false;
    let previous = start;
    for (const node of route) {
      if (range(previous, node) <= .05 || !segmentClear(previous, node, positions))
        return false;
      previous = node;
    }
  }
  return true;
}
function selectMover(obstacles, participant, number, forward, requiredAxis = null) {
  const firstBand = (number + participant * 7) % 3;
  const firstAxis = (Math.floor(number / 2) + participant) % 2;
  for (let attempt = 0; attempt < 12; attempt++) {
    const index = (firstBand + attempt % 3) % 3;
    const axis = requiredAxis ?? ((firstAxis + Math.floor(attempt / 6)) % 2 === 0 ? [1, 0] : [0, 1]);
    const sign = (Math.floor(attempt / 3) % 2 === 0) ? 1 : -1;
    if (!motionClear(obstacles, index, axis, sign) ||
        !routeClear(obstacles, index, axis, sign, forward)) continue;
    obstacles[index].motion = { axis, sign, travel_m: TRAVEL,
      speed_rad_s: SPEED, phase_rad: 0 };
    return true;
  }
  if (requiredAxis) return false;
  throw new Error(`No conflict-free one-axis mover for P${participant} walk ${number}`);
}

export function buildSchedule(participant = 1) {
  if (!Number.isInteger(participant) || participant < 1 || participant > 20) throw new Error('Participant must be 1–20');
  const index = orderIndex(participant);
  const modes = MODE_ORDERS[index];
  const sequence = [];
  const add = (mode, phase, withinMode, moving, block = 0) => {
    const number = sequence.length + 1;
    const forward = number % 2 === 1;
    const pattern = ROW_PATTERNS[(withinMode + (phase === 'scored' ? 2 : 0) +
      participant - 1) % ROW_PATTERNS.length];
    const mirrored = ((participant + modes.indexOf(mode)) % 2) === 0;
    const xShift = (fraction(number * 149 + participant * 37) - .5) * .16;
    const obstacles = pattern.map((lane, band) => {
      const row = mirrored ? 2 - lane : lane;
      const zJitter = (fraction(number * 307 + participant * 59 + band * 97) - .5) * .16;
      const center = [+(GRID_COLUMNS[band] + xShift).toFixed(3), +(GRID_LANES[row] + zJitter).toFixed(3)];
      return { center };
    });
    selectMover(obstacles, participant, number, forward);
    const layout = {
      id: `T${String(number).padStart(2, '0')}`,
      start: forward ? END_A : END_B,
      goal: { center: forward ? END_B : END_A, radius: .55 },
      start_facing_deg: forward ? 90 : 270,
      obstacles,
    };
    sequence.push({ number, phase, mode, moving, block,
      direction: forward ? 'A → B' : 'B → A', layout });
  };
  // Tutorial walking is a separate Quest flow. Visit each mechanism once per
  // scored pass, then revisit it with the opposite
  // motion state. This avoids eight consecutive walks with the same cue.
  for (let pass = 0; pass < 2; pass++) {
    for (let position = 0; position < modes.length; position++) {
      const moving = (pass === 0) === movingFirst(participant, index, position);
      for (let within = 0; within < 4; within++)
        add(modes[position], 'scored', pass * 4 + within, moving,
          pass * modes.length + position + 1);
    }
  }
  // The four walks in each scored moving block keep the same sound system.
  // Assign two long traverses along the route and two across it, choosing
  // only layouts whose full motion and sampled planner routes remain clear.
  for (let block = 1; block <= 6; block++) {
    const walks = sequence.filter(w => w.block === block);
    if (!walks[0].moving) continue;
    const candidates = walks.filter(w => {
      const obstacles = w.layout.obstacles;
      delete obstacles.find(o => o.motion)?.motion;
      return selectMover(obstacles, participant, w.number,
        w.direction === 'A → B', [1, 0]);
    });
    if (candidates.length < 2) throw new Error(`Fewer than two along-route movers in P${participant} block ${block}`);
    const first = (participant + block) % walks.length;
    const chosen = new Set();
    for (let offset = 0; offset < walks.length && chosen.size < 2; offset++) {
      const walk = walks[(first + offset) % walks.length];
      if (candidates.includes(walk)) chosen.add(walk);
    }
    for (const walk of walks) {
      const obstacles = walk.layout.obstacles;
      delete obstacles.find(o => o.motion)?.motion;
      if (!selectMover(obstacles, participant, walk.number,
        walk.direction === 'A → B', chosen.has(walk) ? [1, 0] : [0, 1]))
        throw new Error(`No assigned-axis mover in P${participant} walk ${walk.number}`);
    }
  }
  return sequence;
}
