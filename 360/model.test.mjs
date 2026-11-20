import test from 'node:test';
import assert from 'node:assert/strict';
import { ARENA, PHYSICAL_ROOM, initialScene, currentObstacles, clockHour, proximityTargets, warningInterval, localPathCue, huSoundParameters, sceneFromLayout, segmentClear, planRoute, range } from './model.mjs';
import { buildSchedule, END_A, END_B, GRID_COLUMNS, GRID_LANES } from './schedule.mjs';

test('clock bearings retain Study 1 world convention', () => {
  const player = { x: 0, z: 0, heading: 0 };
  assert.equal(clockHour(player, { x: 0, z: 2 }), 12);
  assert.equal(clockHour(player, { x: 2, z: 0 }), 3);
  assert.equal(clockHour(player, { x: -2, z: 0 }), 9);
  assert.equal(clockHour(player, { x: 0, z: -2 }), 6);
});

test('nearby proximity obstacles include rear positions', () => {
  const player = { x: 0, z: 0, heading: 0 };
  const objects = [{ id: 'rear', x: 0, z: -1 }, { id: 'right', x: 1, z: 1 }, { id: 'far', x: 3, z: 2 }];
  assert.deepEqual(proximityTargets(player, objects).map(o => o.id), ['rear', 'right']);
});

test('warning cadence remains slow at the closest scheduled endpoint and rises near contact', () => {
  assert.ok(warningInterval(1) >= 1.19);
  assert.ok(warningInterval(0.34) >= 0.72);
  assert.ok(warningInterval(0.093) <= 0.31);
  assert.ok(warningInterval(0) >= 0.10 && warningInterval(0) <= 0.12);
  assert.ok(warningInterval(0.5) > warningInterval(0.25));
});

test('route does not take a direct line through a cylinder', () => {
  const start = { x: -1, z: 0 }, goal = { x: 1, z: 0 }, obstacles = [{ x: 0, z: 0 }];
  assert.equal(segmentClear(start, goal, obstacles), false);
  const route = planRoute(start, goal, obstacles);
  assert.ok(route.length >= 2);
  let previous = start;
  for (const node of route) { assert.ok(segmentClear(previous, node, obstacles)); previous = node; }
  assert.ok(range(previous, goal) < .3);
});

test('moving cylinder remains world-anchored when disabled', () => {
  const scene = initialScene();
  scene.moving = false;
  assert.equal(currentObstacles(scene, 8)[2].z, scene.obstacles[2].z);
  scene.moving = true;
  assert.notEqual(currentObstacles(scene, 8)[2].z, scene.obstacles[2].z);
});

test('Hu-style path direction chooses open space and switches to drops when aligned', () => {
  const player = { x: 0, z: 0, heading: 0 };
  const path = localPathCue(player, [{ x: 0, z: 1 }]);
  assert.equal(path.curve.length, 61);
  assert.ok(Math.abs(path.angle) > 10 * Math.PI / 180);
  const aligned = localPathCue({ x: -2, z: 0, heading: Math.PI / 2 }, []);
  assert.ok(Math.abs(aligned.angle) < 1e-9);
  assert.equal(huSoundParameters(aligned).dropActive, true);
  assert.equal(huSoundParameters(path).dropActive, false);
});

test('path cue is silent only when no opening reaches walking clearance', () => {
  const facingEndWall = { x: 2, z: 0, heading: Math.PI / 2 };
  const path = localPathCue(facingEndWall, []);
  assert.ok(path.clearance < .68);
  const sound = huSoundParameters(path);
  assert.equal(sound.fluteActive, false);
  assert.equal(sound.dropActive, false);
});

test('short but walkable opening still produces the fastest water-drop cue', () => {
  const sound = huSoundParameters({ angle: 0, clearance: 1.0, ahead: 1.0 });
  assert.equal(sound.dropActive, true);
  assert.equal(sound.dropSeconds, .5);
});

test('each participant preview balances 24 scored walks in six blocks', () => {
  for (let participant = 1; participant <= 20; participant++) {
    const sequence = buildSchedule(participant);
    assert.equal(sequence.length, 24);
    assert.ok(sequence.every(t => t.phase === 'scored'));
    for (let block = 1; block <= 6; block++) {
      const walks = sequence.filter(t => t.block === block);
      assert.equal(walks.length, 4);
      assert.equal(new Set(walks.map(t => t.mode)).size, 1);
      assert.equal(new Set(walks.map(t => t.moving)).size, 1);
      assert.equal(walks.filter(t => t.direction === 'A → B').length, 2);
    }
    for (const mode of ['warning', 'chime', 'clock']) {
      const scored = sequence.filter(t => t.mode === mode && t.phase === 'scored');
      assert.equal(scored.length, 8);
      assert.equal(scored.filter(t => t.moving).length, 4);
      assert.equal(scored.filter(t => t.direction === 'A → B').length, 4);
      for (const direction of ['A → B', 'B → A']) {
        assert.equal(scored.filter(t => t.direction === direction && t.moving).length, 2);
      }
    }
    sequence.forEach((trial, i) => {
      assert.equal(trial.number, i + 1);
      assert.equal(trial.direction, i % 2 ? 'B → A' : 'A → B');
      assert.deepEqual(trial.layout.start, i % 2 ? END_B : END_A);
      assert.deepEqual(trial.layout.goal.center, i % 2 ? END_A : END_B);
    });
  }
});

test('P03–P20 balance system order; all 20 slots balance motion order', () => {
  const systemOrders = new Map();
  const motionOrders = new Map();
  const coreBySystemAndPosition = new Map();
  for (let participant = 1; participant <= 20; participant++) {
    const blocks = Array.from({ length: 6 }, (_, index) =>
      buildSchedule(participant).find(t => t.block === index + 1));
    const order = [blocks[0].mode, blocks[1].mode, blocks[2].mode].join('/');
    const core = participant >= 3;
    if (core) systemOrders.set(order, (systemOrders.get(order) ?? 0) + 1);
    const movingFirstCount = [blocks[0], blocks[1], blocks[2]]
      .filter(block => block.moving).length;
    assert.ok(movingFirstCount >= 1 && movingFirstCount <= 2);
    for (let i = 1; i < blocks.length; i++)
      assert.notEqual(blocks[i].mode, blocks[i - 1].mode);
    for (let position = 0; position < 3; position++) {
      const first = blocks[position], second = blocks[position + 3];
      assert.equal(first.mode, second.mode);
      assert.notEqual(first.moving, second.moving);
      const key = `${first.mode}/${first.moving ? 'moving' : 'static'}`;
      motionOrders.set(key, (motionOrders.get(key) ?? 0) + 1);
      if (core) {
        const positionKey = `${first.mode}/${position}/${first.moving ? 'moving' : 'static'}`;
        coreBySystemAndPosition.set(positionKey,
          (coreBySystemAndPosition.get(positionKey) ?? 0) + 1);
      }
    }
  }
  assert.equal(systemOrders.size, 6);
  assert.ok([...systemOrders.values()].every(count => count === 3));
  assert.ok([...motionOrders.values()].every(count => count === 10));
  assert.ok([...coreBySystemAndPosition.values()].every(count => count === 3));
});

test('generated grid scenes have one obstacle per band and a passable route', () => {
  assert.equal(PHYSICAL_ROOM.maxX - PHYSICAL_ROOM.minX, 7);
  assert.equal(PHYSICAL_ROOM.maxZ - PHYSICAL_ROOM.minZ, 4);
  assert.equal(ARENA.maxX - ARENA.minX, 6);
  assert.equal(ARENA.maxZ - ARENA.minZ, 2.8);
  assert.deepEqual(END_A, [1, 2]);
  assert.deepEqual(END_B, [6, 2]);
  for (let participant = 1; participant <= 20; participant++) for (const trial of buildSchedule(participant)) {
    const scene = sceneFromLayout(trial.layout);
    assert.equal(scene.obstacles.length, 3);
    assert.deepEqual(scene.obstacles.map(o => o.id), ['O1', 'O2', 'O3']);
    assert.equal(scene.obstacles.filter(o => o.moving).length, 1);
    assert.equal(scene.moving, false);
    assert.ok(scene.obstacles.some(o => Math.abs(o.z) < .2));
    for (const item of [scene.player, scene.goal, ...scene.obstacles]) {
      assert.ok(item.x >= ARENA.minX + .5 && item.x <= ARENA.maxX - .5);
      assert.ok(item.z >= ARENA.minZ + .5 && item.z <= ARENA.maxZ - .5);
    }
    const route = planRoute(scene.player, scene.goal, currentObstacles(scene, 0));
    let previous = scene.player;
    for (const node of route) { assert.ok(segmentClear(previous, node, scene.obstacles)); previous = node; }
    assert.ok(range(previous, scene.goal) < .3);
    for (let band = 0; band < 3; band++) assert.ok(Math.abs(scene.obstacles[band].x - (GRID_COLUMNS[band] - 3.5)) <= .081);
    for (const lane of GRID_LANES) assert.ok(scene.obstacles.filter(o => Math.abs(o.z - (lane - 2)) <= .081).length <= 2);
  }
});

test('motion changes only the selected cylinder and keeps the same scene', () => {
  const scene = sceneFromLayout(buildSchedule(1)[0].layout);
  const staticPositions = currentObstacles(scene, 2);
  assert.ok(staticPositions.every(o => o.color === '#1989f7'));
  scene.moving = true;
  const movingPositions = currentObstacles(scene, 2);
  const mover = scene.obstacles.findIndex(o => o.moving);
  for (let i = 0; i < 3; i++) {
    if (i === mover) {
      assert.equal(movingPositions[i].color, '#f4b02a');
      assert.notDeepEqual([movingPositions[i].x, movingPositions[i].z],
        [staticPositions[i].x, staticPositions[i].z]);
    }
    else assert.deepEqual(movingPositions[i], staticPositions[i]);
  }
});

test('each cylinder and both motion axes occur under every sound system', () => {
  const seen = new Map();
  const axisCounts = new Map();
  for (let participant = 1; participant <= 20; participant++)
    for (const trial of buildSchedule(participant)) {
      if (trial.phase !== 'scored' || !trial.moving) continue;
      const band = trial.layout.obstacles.findIndex(o => o.motion);
      const axis = trial.layout.obstacles[band].motion.axis[0] ? 'along' : 'lateral';
      const key = trial.mode;
      if (!seen.has(key)) seen.set(key, new Set());
      seen.get(key).add(`${band}/${axis}`);
      axisCounts.set(`${key}/${axis}`, (axisCounts.get(`${key}/${axis}`) ?? 0) + 1);
    }
  for (const mode of ['warning', 'chime', 'clock']) {
    assert.equal(seen.get(mode).size, 6, mode);
    assert.equal(axisCounts.get(`${mode}/along`), 40, mode);
    assert.equal(axisCounts.get(`${mode}/lateral`), 40, mode);
  }
});

test('moving blocks retain one mechanism and split motion axes evenly', () => {
  for (let participant = 1; participant <= 20; participant++) {
    const scored = buildSchedule(participant).filter(w => w.phase === 'scored');
    for (let block = 1; block <= 6; block++) {
      const walks = scored.filter(w => w.block === block);
      assert.equal(walks.length, 4);
      assert.equal(new Set(walks.map(w => w.mode)).size, 1);
      assert.equal(new Set(walks.map(w => w.moving)).size, 1);
      if (walks[0].moving) {
        assert.equal(walks.filter(w => w.layout.obstacles.some(o => o.motion?.axis[0])).length, 2);
        assert.ok(walks.every(w => w.layout.obstacles.find(o => o.motion).motion.travel_m === 1.00));
      }
    }
  }
});

test('grid mover paths preserve an 0.8 m gap between cylinder edges', () => {
  for (let participant = 1; participant <= 20; participant++) for (const trial of buildSchedule(participant)) {
    const scene = sceneFromLayout(trial.layout);
    scene.moving = true;
    for (let time = 0; time <= 10; time += .25) {
      const objects = currentObstacles(scene, time);
      for (let i = 0; i < objects.length; i++) for (let j = i + 1; j < objects.length; j++) {
        assert.ok(range(objects[i], objects[j]) >= 1.3 - 1e-6, `${trial.layout.id} at ${time}s`);
      }
    }
  }
});
