import { ARENA, PHYSICAL_ROOM, BODY_RADIUS, CYLINDER_RADIUS, SAFETY_MARGIN, sceneFromLayout, currentObstacles, range, relativeBearing, clockHour, proximityTargets, warningInterval, planRoute } from './model.mjs';
import { Study2Audio } from './audio.mjs';
import { buildSchedule, END_A, END_B, GRID_COLUMNS, GRID_LANES } from './schedule.mjs';
import { createScheduleMap, moverFor, scheduleCounts } from './schedule-preview.mjs';

const $ = id => document.getElementById(id);
const canvasPov = $('pov'), canvasRadar = $('radar'), viewport = $('viewport');
const modeNames = { warning: 'Proximity warning', chime: 'Object chime', clock: 'Clock guidance' };
const explanations = {
  warning: 'Nearby cylinders make spatial taps. The interval shortens as surface distance shrinks; you choose the route.',
  chime: 'Nearby cylinders in any direction make spatial chimes, nearest first. The nearer the cylinder, the higher the pitch.',
  clock: 'Korean clock speech points toward the next waypoint on a route to the destination. Obstacles are not named.',
};
let sequence = buildSchedule(1), trialIndex = 0;
let scene = sceneFromLayout(sequence[0].layout), mode = 'warning', running = false, lowVisibility = false, mainView = 'pov';
let elapsed = 0, lastFrame = performance.now(), route = [], nextPlan = 0;
let motionPreviewPlaying = false, lastScheduleMapAt = 0;
let audioEpoch = 0, nextGoalAt = 0, nextWarningAt = 0, chimeCursor = 0, activeId = null, keyboard = new Set(), reached = false;
let goalPending = false, goalHeld = false;
const audio = new Study2Audio(ids => { $('cueCard').classList.toggle('sounding', ids.length > 0); activeId = ids[0] || null; });
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

function status(text) { $('status').textContent = text; }
function cue(title, detail) { $('cueTitle').textContent = title; $('cueDetail').textContent = detail; }
function current() { return currentObstacles(scene, elapsed); }
function renderSchedule() {
  const root = $('scheduleRows'), counts = scheduleCounts(sequence);
  root.replaceChildren();
  $('scheduleCounts').textContent = `${counts.scored} scored · ${counts.static} static / ${counts.moving} moving · moving O1 ${counts.byMover[0]}, O2 ${counts.byMover[1]}, O3 ${counts.byMover[2]} · along ${counts.byAxis.along}, across ${counts.byAxis.across}`;
  for (const trial of sequence) {
    const row = document.createElement('button'); row.type = 'button';
    row.className = 'schedule-row'; row.dataset.walk = String(trial.number);
    const number = document.createElement('strong'); number.textContent = String(trial.number).padStart(2, '0');
    const condition = document.createElement('span');
    condition.textContent = modeNames[trial.mode];
    const phase = document.createElement('small'); phase.textContent = `Block ${trial.block}`;
    condition.append(phase);
    const motion = document.createElement('span');
    motion.textContent = trial.moving ? `${moverFor(trial).id} · ${moverFor(trial).axis}` : '3 static';
    motion.append(Object.assign(document.createElement('small'), { textContent: trial.direction }));
    row.append(number, condition, motion, createScheduleMap(trial, { compact: true }));
    row.addEventListener('click', () => selectTrial(trial.number - 1));
    root.append(row);
  }
}
function updateScheduleMap() {
  const trial = sequence[trialIndex], mover = moverFor(trial);
  $('scheduleSelectedTitle').textContent = `Walk ${trial.number} · ${modeNames[trial.mode]} · Block ${trial.block}`;
  $('scheduleSelectedMap').replaceChildren(createScheduleMap(trial, { seconds: elapsed }));
  $('scheduleSelectedMeta').textContent = `${trial.direction} · ${trial.moving ? `${mover.id} moves ${mover.travel.toFixed(2)} m ${mover.axis} the route` : 'All three cylinders stationary'} · phase ${elapsed.toFixed(1)} s`;
  $('motionTime').value = String(elapsed % (2 * Math.PI / .7));
  $('motionTimeValue').value = `${elapsed.toFixed(1)} s`;
}
function updateTrialDisplay() {
  const trial = sequence[trialIndex];
  const override = mode !== trial.mode || scene.moving !== trial.moving;
  const mover = scene.obstacles.findIndex(o => o.moving);
  const motionLabel = scene.moving
    ? `O${mover + 1} moving ${scene.obstacles[mover].axisX ? 'along' : 'across'} the route`
    : '3 static';
  $('sceneInfo').textContent = `Walk ${trial.number}/24 · Scored · ${trial.direction}`;
  $('trialDetail').textContent = `${trial.number} of 24 scored · Block ${trial.block} of 6 · ${trial.direction} · ${motionLabel}${override ? ' · Manual preview override' : ''}`;
  $('prevTrial').disabled = trialIndex === 0;
  $('nextTrial').disabled = trialIndex === sequence.length - 1;
  $('trialProgress').style.width = `${trial.number / sequence.length * 100}%`;
  for (const row of $('scheduleRows').children) row.classList.toggle('active', Number(row.dataset.walk) === trial.number);
  updateScheduleMap();
}
function setMode(next) {
  mode = next;
  for (const name of Object.keys(modeNames)) {
    const selected = name === mode;
    $(name).classList.toggle('active', selected);
    $(name).setAttribute('aria-pressed', String(selected));
  }
  $('modeName').textContent = modeNames[mode];
  $('modeExplain').textContent = explanations[mode];
  audio.stop(); audioEpoch++; nextWarningAt = 0; chimeCursor = 0;
  cue(modeNames[mode], running ? 'Listening in the same scene' : 'Press Start audio to hear this mechanism');
  if (running) void soundLoop(audioEpoch);
  updateTrialDisplay();
}
function setMotion(on) {
  const changed = scene.moving !== on;
  scene.moving = on;
  $('motion').textContent = on ? 'Scene: 1 moving + 2 static' : 'Scene: 3 static';
  $('motion').setAttribute('aria-pressed', String(on));
  nextPlan = 0;
  if (changed) resetWalk();
  updateTrialDisplay();
}
function setVisibility(on) {
  lowVisibility = on;
  viewport.classList.toggle('low-visibility', on);
  $('visibility').textContent = `Low visibility: ${on ? 'on' : 'off'}`;
  $('visibility').setAttribute('aria-pressed', String(on));
}
function setMain(view) {
  mainView = view;
  viewport.classList.toggle('radar-main', view === 'radar');
  for (const name of ['pov', 'radar']) {
    const primary = name === view;
    $(`${name}View`).className = `scene-view ${primary ? 'primary' : 'inset'}`;
    $(`${name}View`).querySelector('button').hidden = primary;
  }
  $('viewHint').textContent = view === 'radar' ? 'Click the view to return' : 'Click the map to enlarge it';
}
function resetWalk() {
  scene.player = { ...(scene.start || { x: 0, z: 0, heading: 0 }) };
  elapsed = 0; nextPlan = 0; reached = false; nextWarningAt = 0; chimeCursor = 0;
  motionPreviewPlaying = false;
  $('playMotion').setAttribute('aria-pressed', 'false'); $('playMotion').textContent = 'Play obstacle motion';
  $('goalReached').hidden = true;
  cue('At the start', running ? 'Walk with W/A/S/D; Q/E turns' : 'Press Start audio, then walk with W/A/S/D');
  status('Walk reset to the start.');
  updateScheduleMap();
}
function selectTrial(index) {
  if (index < 0 || index >= sequence.length) return;
  if (running) pauseAudio();
  trialIndex = index;
  const trial = sequence[index];
  scene = sceneFromLayout(trial.layout);
  setMode(trial.mode);
  setMotion(trial.moving);
  resetWalk();
  updateTrialDisplay();
  status(`Walk ${trial.number} loaded. Start at end ${trial.direction[0]}.`);
}
async function startAudio() {
  if (running) { pauseAudio(); return; }
  try {
    cue('Loading audio', 'Preparing Korean clock recordings');
    await audio.enable();
    if (running) return;
    running = true; nextGoalAt = performance.now() / 1000; goalPending = false;
    $('startAudio').textContent = 'Pause audio';
    status('Sound on. Headphones recommended.');
    void soundLoop(++audioEpoch);
  } catch (error) {
    cue('Audio unavailable', error.message);
    status(error.message);
  }
}
function pauseAudio() {
  running = false; audioEpoch++; audio.stop(); goalPending = false; goalHeld = false;
  $('startAudio').textContent = 'Start audio';
  cue('Paused', 'The scene and walker position are preserved');
  status('Audio paused.');
}

async function soundLoop(token) {
  while (running && token === audioEpoch && !reached) {
    const obstacles = current(), player = scene.player, now = performance.now() / 1000;
    audio.updateListener(player);
    if (goalHeld && now >= nextGoalAt) goalPending = true;
    if (goalPending && now >= nextGoalAt) {
      audio.stopFlute();
      cue('Destination beacon', 'The same ascending two-note bell in every mode');
      goalPending = false;
      nextGoalAt = now + 0.9;
      await audio.playGoal(scene.goal);
      if (token !== audioEpoch) break;
      await wait(200);
      continue;
    }
    if (mode === 'warning') {
      const targets = proximityTargets(player, obstacles);
      const due = targets[0];
      if (!due || now < nextWarningAt) { cue('Monitoring nearby obstacles', `${targets.length} of ${obstacles.length} obstacles within 1 m`); await wait(35); continue; }
      const interval = warningInterval(due.surfaceDistance);
      nextWarningAt = now + interval;
      cue(`Warning · ${due.id}`, `${due.surfaceDistance.toFixed(1)} m surface clearance · ${interval.toFixed(2)} s interval`);
      await audio.playTap(due, due.id, 560);
      await wait(18);
    } else if (mode === 'chime') {
      const eligible = obstacles.filter(o => range(player, o) <= 2.5)
        .sort((a, b) => range(player, a) - range(player, b) || a.id.localeCompare(b.id));
      if (!eligible.length) {
        chimeCursor = 0;
        cue('No cylinder in chime range', 'Move within 2.5 m to hear a spatial object chime');
        await wait(60); continue;
      }
      const index = chimeCursor % eligible.length, object = eligible[index];
      const distance = range(player, object);
      const pitchIndex = Math.max(0, Math.min(8, Math.round((distance - .5) / 2 * 8)));
      const pitch = 260 * (150 / 260) ** (pitchIndex / 8);
      cue(`Object chime · ${object.id}`, `${distance.toFixed(1)} m · ${Math.round(pitch)} Hz · ${eligible.length} eligible`);
      await audio.playChime(object, object.id, pitch);
      chimeCursor = (index + 1) % eligible.length;
      await wait(640 + (chimeCursor === 0 ? 900 : 0));
    } else {
      audio.stopFlute();
      const waypoint = route[0] || scene.goal;
      const hour = clockHour(player, waypoint);
      cue(`${hour} o’clock · next waypoint`, `Korean clock speech directs a route around the cylinders`);
      await audio.playClock(hour, waypoint);
      await wait(1050);
    }
  }
}

function surface(canvas) {
  const box = canvas.getBoundingClientRect(), scale = Math.min(devicePixelRatio || 1, 2);
  const w = Math.max(1, box.width), h = Math.max(1, box.height);
  const pw = Math.round(w * scale), ph = Math.round(h * scale);
  if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
  const g = canvas.getContext('2d'); g.setTransform(scale, 0, 0, scale, 0, 0); g.clearRect(0, 0, w, h);
  return { g, w, h };
}
function cylinder(g, x, y, width, height, color) {
  const rx = width / 2, ry = Math.max(6, Math.min(17, width * .18));
  g.fillStyle = color; g.strokeStyle = '#111'; g.lineWidth = 3;
  g.fillRect(x - rx, y - height / 2 + ry, width, height - 2 * ry);
  g.strokeRect(x - rx, y - height / 2 + ry, width, height - 2 * ry);
  g.beginPath(); g.ellipse(x, y + height / 2 - ry, rx, ry, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  g.beginPath(); g.ellipse(x, y - height / 2 + ry, rx, ry, 0, 0, Math.PI * 2); g.fill(); g.stroke();
}
function drawPOV(obstacles) {
  const { g, w, h } = surface(canvasPov), player = scene.player, focal = h * .85;
  g.fillStyle = lowVisibility ? '#a8a8a8' : '#fff'; g.fillRect(0, 0, w, h);
  if (lowVisibility) return;
  const things = [...obstacles.map(o => ({ ...o, kind: 'obstacle' })), { ...scene.goal, kind: 'goal', color: '#e0b914' }]
    .map(o => ({ ...o, distance: range(player, o), angle: Math.atan2(o.x - player.x, o.z - player.z) - player.heading }))
    .sort((a, b) => b.distance - a.distance);
  for (const o of things) {
    if (Math.cos(o.angle) < .18 || o.distance < .2) continue;
    const x = w / 2 + Math.tan(o.angle) * focal, height = (o.kind === 'goal' ? .8 : 1.0) * focal / o.distance;
    if (x < -100 || x > w + 100) continue;
    if (o.kind === 'goal') {
      g.fillStyle = '#e0b914'; g.strokeStyle = '#111'; g.lineWidth = 3;
      const markerY = h * .32;
      const radius = Math.min(45, Math.max(11, height * .24));
      g.beginPath(); g.arc(x, markerY, radius, 0, 2 * Math.PI); g.fill(); g.stroke();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(x, markerY, radius * .42, 0, 2 * Math.PI); g.fill();
      g.fillStyle = '#111'; g.font = 'bold 12px Arial'; g.textAlign = 'center'; g.fillText('DESTINATION', x, markerY - radius - 9);
    } else cylinder(g, x, h * .54, Math.max(12, CYLINDER_RADIUS * 2 * focal / o.distance), height, o.color);
  }
  g.strokeStyle = '#bdbdbd'; g.lineWidth = 1;
  g.beginPath(); g.moveTo(w / 2 - 11, h / 2); g.lineTo(w / 2 + 11, h / 2); g.moveTo(w / 2, h / 2 - 11); g.lineTo(w / 2, h / 2 + 11); g.stroke();
}
function drawRadar(obstacles) {
  const { g, w, h } = surface(canvasRadar), pad = Math.min(32, Math.min(w, h) * .08);
  const scale = Math.min((w - 2 * pad) / (PHYSICAL_ROOM.maxX - PHYSICAL_ROOM.minX), (h - 2 * pad) / (PHYSICAL_ROOM.maxZ - PHYSICAL_ROOM.minZ));
  const cx = w / 2, cz = h / 2;
  const screen = p => ({ x: cx + p.x * scale, y: cz - p.z * scale });
  g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#e4e4e4'; g.lineWidth = 1;
  const outer0 = screen({ x: PHYSICAL_ROOM.minX, z: PHYSICAL_ROOM.minZ });
  const outer1 = screen({ x: PHYSICAL_ROOM.maxX, z: PHYSICAL_ROOM.maxZ });
  g.strokeRect(outer0.x, outer1.y, outer1.x - outer0.x, outer0.y - outer1.y);
  const p0 = screen({ x: ARENA.minX, z: ARENA.minZ }), p1 = screen({ x: ARENA.maxX, z: ARENA.maxZ });
  g.setLineDash([4, 4]); g.strokeStyle = '#9fabb8';
  g.strokeRect(p0.x, p1.y, p1.x - p0.x, p0.y - p1.y);
  g.setLineDash([]);
  g.setLineDash([5, 5]); g.strokeStyle = '#a4afbd';
  for (const z of GRID_LANES) { const y = screen({ x: 0, z: z - 2 }).y; g.beginPath(); g.moveTo(p0.x, y); g.lineTo(p1.x, y); g.stroke(); }
  for (const x of GRID_COLUMNS) { const px = screen({ x: x - 3.5, z: 0 }).x; g.beginPath(); g.moveTo(px, p0.y); g.lineTo(px, p1.y); g.stroke(); }
  g.setLineDash([]);
  for (const x of GRID_COLUMNS) for (const z of GRID_LANES) {
    const p = screen({ x: x - 3.5, z: z - 2 });
    g.fillStyle = '#c3ccd6'; g.beginPath(); g.arc(p.x, p.y, 2.5, 0, 2 * Math.PI); g.fill();
  }
  const walker = screen(scene.player), destination = screen(scene.goal);
  for (const [name, point] of [['A', END_A], ['B', END_B]]) {
    const p = screen({ x: point[0] - 3.5, z: point[1] - 2 });
    g.fillStyle = '#e8f3eb'; g.strokeStyle = '#5b8266'; g.lineWidth = 1.5;
    g.beginPath(); g.arc(p.x, p.y, 12, 0, 2 * Math.PI); g.fill(); g.stroke();
    g.fillStyle = '#315640'; g.font = 'bold 11px Arial'; g.textAlign = 'center'; g.fillText(name, p.x, p.y + 4);
  }
  if (route.length) {
    g.strokeStyle = '#3d63b2'; g.lineWidth = 2.2; g.setLineDash([5, 5]);
    g.beginPath(); g.moveTo(walker.x, walker.y);
    for (const node of route) { const p = screen(node); g.lineTo(p.x, p.y); }
    g.stroke(); g.setLineDash([]);
    const wp = screen(route[0]); g.fillStyle = '#3d63b2'; g.fillRect(wp.x - 4, wp.y - 4, 8, 8);
  }
  const movingTemplate = scene.moving ? scene.obstacles.find(o => o.moving) : null;
  if (movingTemplate) {
    const axisX = movingTemplate.axisX, axisZ = movingTemplate.axisZ;
    const a = screen({ x: movingTemplate.homeX, z: movingTemplate.homeZ });
    const b = screen({ x: movingTemplate.homeX + axisX * movingTemplate.sign * movingTemplate.travel,
      z: movingTemplate.homeZ + axisZ * movingTemplate.sign * movingTemplate.travel });
    g.strokeStyle = '#c46b20'; g.lineWidth = 5; g.lineCap = 'round';
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
    g.fillStyle = '#fff'; g.strokeStyle = '#a6531b'; g.lineWidth = 2;
    for (const p of [a, b]) { g.beginPath(); g.arc(p.x, p.y, 4, 0, Math.PI * 2); g.fill(); g.stroke(); }
  }
  g.fillStyle = '#e0b914'; g.strokeStyle = '#111'; g.lineWidth = 2;
  g.beginPath(); g.arc(destination.x, destination.y, 9, 0, 2 * Math.PI); g.fill(); g.stroke();
  g.fillStyle = '#111'; g.font = 'bold 11px Arial'; g.textAlign = 'left'; g.fillText('G', destination.x + 12, destination.y + 4);
  for (const o of obstacles) {
    const p = screen(o), radius = Math.max(7, CYLINDER_RADIUS * scale);
    g.fillStyle = o.color; g.strokeStyle = o.id === activeId ? '#ec2828' : '#111'; g.lineWidth = o.id === activeId ? 4 : 2;
    g.beginPath(); g.arc(p.x, p.y, radius, 0, Math.PI * 2); g.fill(); g.stroke();
    g.fillStyle = '#111'; g.font = 'bold 12px Arial'; g.textAlign = 'left'; g.fillText(o.id, p.x + radius + 4, p.y + 4);
  }
  g.strokeStyle = '#111'; g.lineWidth = 3; g.beginPath(); g.moveTo(walker.x, walker.y);
  g.lineTo(walker.x + Math.sin(scene.player.heading) * 20, walker.y - Math.cos(scene.player.heading) * 20); g.stroke();
  g.fillStyle = '#111'; g.beginPath(); g.arc(walker.x, walker.y, 6, 0, 2 * Math.PI); g.fill();
  g.fillStyle = '#555'; g.font = '12px Arial'; g.textAlign = 'left'; g.fillText('↑ world +Z', 9, 17);
}
function move(dt, obstacles) {
  const p = scene.player, turn = (keyboard.has('e') ? 1 : 0) - (keyboard.has('q') ? 1 : 0);
  p.heading += turn * 1.65 * dt;
  const forward = (keyboard.has('w') ? 1 : 0) - (keyboard.has('s') ? 1 : 0);
  const side = (keyboard.has('d') ? 1 : 0) - (keyboard.has('a') ? 1 : 0);
  if (!forward && !side) return;
  const factor = 1.35 * dt / Math.hypot(forward, side);
  const dx = (forward * Math.sin(p.heading) + side * Math.cos(p.heading)) * factor;
  const dz = (forward * Math.cos(p.heading) - side * Math.sin(p.heading)) * factor;
  const centerMargin = BODY_RADIUS + SAFETY_MARGIN;
  const next = { x: Math.max(ARENA.minX + centerMargin, Math.min(ARENA.maxX - centerMargin, p.x + dx)), z: Math.max(ARENA.minZ + centerMargin, Math.min(ARENA.maxZ - centerMargin, p.z + dz)) };
  if (obstacles.every(o => range(next, o) > BODY_RADIUS + CYLINDER_RADIUS)) Object.assign(p, next);
  if (!reached && range(p, scene.goal) < (scene.goalRadius || .45)) {
    reached = true; $('goalReached').hidden = false; pauseAudio();
    cue('Destination reached', 'Turn to face the other end before the next walk');
    $('goalReached').querySelector('small').textContent = trialIndex < sequence.length - 1 ? 'Turn around here, then select Next walk' : '24-walk preview complete';
    status('Destination reached.');
  }
}
function frame(now) {
  const dt = Math.min(.05, (now - lastFrame) / 1000); lastFrame = now;
  if ((running || motionPreviewPlaying) && !reached) elapsed += dt;
  const obstacles = current();
  if (!reached) move(dt, obstacles);
  audio.updateListener(scene.player);
  audio.updateSources(Object.fromEntries(obstacles.map(o => [o.id, o])));
  if (now > nextPlan) {
    const predicted = currentObstacles(scene, elapsed + .7);
    route = planRoute(scene.player, scene.goal, predicted);
    nextPlan = now + 450;
  }
  drawPOV(obstacles); drawRadar(obstacles);
  if (now - lastScheduleMapAt > 120) { updateScheduleMap(); lastScheduleMapAt = now; }
  requestAnimationFrame(frame);
}

for (const name of Object.keys(modeNames)) $(name).addEventListener('click', () => setMode(name));
$('startAudio').addEventListener('click', startAudio);
$('goalCue').addEventListener('pointerdown', () => {
  if (!running) { status('Start audio first.'); return; }
  goalPending = true; goalHeld = true;
});
for (const kind of ['pointerup', 'pointercancel', 'lostpointercapture'])
  $('goalCue').addEventListener(kind, () => { goalHeld = false; });
$('reset').addEventListener('click', resetWalk);
$('prevTrial').addEventListener('click', () => selectTrial(trialIndex - 1));
$('nextTrial').addEventListener('click', () => selectTrial(trialIndex + 1));
$('participant').addEventListener('change', event => {
  sequence = buildSchedule(Number(event.target.value));
  selectTrial(0);
});
$('motion').addEventListener('click', () => setMotion(!scene.moving));
$('playMotion').addEventListener('click', () => {
  motionPreviewPlaying = !motionPreviewPlaying;
  $('playMotion').setAttribute('aria-pressed', String(motionPreviewPlaying));
  $('playMotion').textContent = motionPreviewPlaying ? 'Pause obstacle motion' : 'Play obstacle motion';
});
$('motionTime').addEventListener('input', event => {
  elapsed = Number(event.target.value);
  nextPlan = 0;
  updateScheduleMap();
});
$('visibility').addEventListener('click', () => setVisibility(!lowVisibility));
document.querySelectorAll('.swap-view').forEach(button => button.addEventListener('click', () => setMain(button.dataset.view)));
window.addEventListener('keydown', event => {
  if (event.repeat && event.key.toLowerCase() === ' ') return;
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(event.target.tagName)) return;
  const key = event.key.toLowerCase();
  if (key === 'g') {
    if (!event.repeat && running) { goalPending = true; goalHeld = true; }
    event.preventDefault(); return;
  }
  if ('wasdqe'.includes(key) && key.length === 1) { keyboard.add(key); event.preventDefault(); }
  if (key === ' ') { event.preventDefault(); void startAudio(); }
});
window.addEventListener('keyup', event => {
  keyboard.delete(event.key.toLowerCase());
  if (event.key.toLowerCase() === 'g') goalHeld = false;
});
window.addEventListener('blur', () => { keyboard.clear(); goalHeld = false; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { keyboard.clear(); if (running) pauseAudio(); } });
renderSchedule(); setVisibility(false); setMain('pov'); selectTrial(0);
requestAnimationFrame(frame);
