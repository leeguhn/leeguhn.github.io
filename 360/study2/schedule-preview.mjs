// Read-only preview of the deterministic Quest walk schedule. Coordinates are
// room coordinates: A is (1, 2), B is (6, 2), and each cylinder is 0.5 m wide.
import { currentObstacles, planRoute, sceneFromLayout } from './model.mjs';

export function moverFor(trial) {
  const index = trial.layout.obstacles.findIndex(obstacle => obstacle.motion);
  const obstacle = trial.layout.obstacles[index];
  return { id: `O${index + 1}`, index,
    axis: obstacle.motion.axis[0] ? 'along' : 'across',
    travel: obstacle.motion.travel_m, sign: obstacle.motion.sign };
}

export function scheduleCounts(walks) {
  const counts = { practice: 0, scored: 0, static: 0, moving: 0,
    byMover: [0, 0, 0], byAxis: { along: 0, across: 0 } };
  for (const walk of walks) {
    counts[walk.phase]++;
    if (!walk.moving) { counts.static++; continue; }
    counts.moving++;
    const mover = moverFor(walk);
    counts.byMover[mover.index]++;
    counts.byAxis[mover.axis]++;
  }
  return counts;
}

export function createScheduleMap(trial, { seconds = 0, compact = false } = {}) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 780 460');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `Walk ${trial.number}: three cylinder positions, ${trial.moving ?
    `${moverFor(trial).id} moving ${moverFor(trial).axis} the route` : 'all stationary'}, and a candidate route`);
  svg.classList.add(compact ? 'schedule-mini-map' : 'schedule-detail-map');
  const add = (tag, attributes, parent = svg) => {
    const node = document.createElementNS(ns, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, String(value));
    parent.append(node);
    return node;
  };
  const point = ([x, y]) => ({ x: 40 + x * 100, y: 430 - y * 100 });
  const world = ({ x, z }) => point([x + 3.5, z + 2]);
  add('rect', { x: 40, y: 30, width: 700, height: 400, rx: 8,
    fill: '#fff', stroke: '#b8c5d4', 'stroke-width': 3 });
  add('rect', { x: 90, y: 90, width: 600, height: 280,
    fill: '#f8fafc', stroke: '#c8d3e1', 'stroke-width': 2, 'stroke-dasharray': '9 7' });
  if (!compact) {
    for (const x of [1.95, 3.5, 5.05]) {
      const p = point([x, 0]);
      add('line', { x1: p.x, y1: 90, x2: p.x, y2: 370,
        stroke: '#e5eaf0', 'stroke-width': 2 });
    }
    for (const y of [1.3, 2, 2.7]) {
      const p = point([0, y]);
      add('line', { x1: 90, y1: p.y, x2: 690, y2: p.y,
        stroke: '#e5eaf0', 'stroke-width': 2 });
    }
  }
  const scene = sceneFromLayout(trial.layout);
  scene.moving = trial.moving;
  const obstacles = currentObstacles(scene, seconds);
  const route = planRoute(scene.start, scene.goal, obstacles);
  if (route.length) {
    const points = [scene.start, ...route].map(world).map(p => `${p.x},${p.y}`).join(' ');
    add('polyline', { points, fill: 'none', stroke: '#4568b1',
      'stroke-width': compact ? 8 : 6, 'stroke-dasharray': compact ? '15 9' : '13 9',
      'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
  }
  if (trial.moving) {
    const mover = moverFor(trial);
    const o = trial.layout.obstacles[mover.index];
    const [dx, dy] = o.motion.axis;
    const a = point(o.center);
    const b = point([o.center[0] + dx * mover.sign * mover.travel,
      o.center[1] + dy * mover.sign * mover.travel]);
    add('line', { x1: a.x, y1: a.y, x2: b.x, y2: b.y,
      stroke: '#c46b20', 'stroke-width': compact ? 13 : 11,
      'stroke-linecap': 'round' });
    for (const p of [a, b]) add('circle', { cx: p.x, cy: p.y, r: compact ? 8 : 7,
      fill: '#fff', stroke: '#a6531b', 'stroke-width': 4 });
  }
  for (const [label, coords, fill] of [
    ['A', [1, 2], '#32775b'], ['B', [6, 2], '#dba631']]) {
    const p = point(coords);
    add('circle', { cx: p.x, cy: p.y, r: compact ? 15 : 18, fill, stroke: '#fff', 'stroke-width': 3 });
    if (!compact) {
      const t = add('text', { x: p.x, y: p.y + 5, 'text-anchor': 'middle',
        fill: '#fff', 'font-size': 15, 'font-weight': 'bold' });
      t.textContent = label;
    }
  }
  obstacles.forEach((obstacle, index) => {
    const p = world(obstacle), moving = trial.moving && index === moverFor(trial).index;
    add('circle', { cx: p.x, cy: p.y, r: 25,
      fill: moving ? '#e79b42' : '#4b8de5', stroke: '#1e3554', 'stroke-width': 4 });
    if (!compact) {
      const t = add('text', { x: p.x, y: p.y + 6, 'text-anchor': 'middle',
        fill: '#fff', 'font-size': 18, 'font-weight': 'bold' });
      t.textContent = `O${index + 1}`;
    }
  });
  if (!compact) {
    const start = point(trial.layout.start), goal = point(trial.layout.goal.center);
    for (const [p, label] of [[start, 'START'], [goal, 'GOAL']]) {
      const t = add('text', { x: p.x, y: p.y - 29,
        'text-anchor': 'middle', fill: '#33465e', 'font-size': 16,
        'font-weight': 'bold' });
      t.textContent = label;
    }
  }
  return svg;
}
