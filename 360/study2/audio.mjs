// Browser HRTF rehearsal. Meta XR Audio on Quest is a separate renderer.
const CLOCK_NAMES = Array.from({ length: 12 }, (_, i) => `clock-${i + 1}`);
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

export class Study2Audio {
  constructor(onActivity = () => {}) {
    this.onActivity = onActivity;
    this.context = null;
    this.master = null;
    this.clocks = new Map();
    this.loading = null;
    this.voices = new Set();
    this.epoch = 0;
    this.flute = null;
  }

  async enable() {
    if (!this.context) {
      const Type = window.AudioContext || window.webkitAudioContext;
      if (!Type) throw new Error('Web Audio is unavailable in this browser.');
      this.context = new Type();
      this.master = this.context.createGain();
      this.master.gain.value = 0.55;
      this.master.connect(this.context.destination);
    }
    await this.context.resume();
    if (!this.loading) this.loading = Promise.all(CLOCK_NAMES.map(async name => {
      const response = await fetch(new URL(`./audio/${name}.wav`, import.meta.url));
      if (!response.ok) throw new Error(`Could not load Korean speech: ${name}`);
      this.clocks.set(name, await this.context.decodeAudioData(await response.arrayBuffer()));
    }));
    await this.loading;
  }

  updateListener(player) {
    if (!this.context) return;
    const l = this.context.listener, t = this.context.currentTime;
    const set = (prefix, xyz) => {
      if (l[`${prefix}X`]) ['X', 'Y', 'Z'].forEach((axis, i) => l[`${prefix}${axis}`].setValueAtTime(xyz[i], t));
      else if (prefix === 'position') l.setPosition(...xyz);
    };
    set('position', [player.x, 0, -player.z]);
    const f = [Math.sin(player.heading), 0, -Math.cos(player.heading)];
    if (l.forwardX) { set('forward', f); set('up', [0, 1, 0]); }
    else l.setOrientation(...f, 0, 1, 0);
  }

  updateSources(positions) {
    if (!this.context) return;
    const t = this.context.currentTime;
    for (const voice of this.voices) {
      const p = positions[voice.id];
      if (!p) continue;
      voice.panner.positionX?.setValueAtTime(p.x, t);
      voice.panner.positionZ?.setValueAtTime(-p.z, t);
    }
  }

  tapBuffer(frequency, duration = 0.1) {
    const sampleRate = this.context.sampleRate, count = Math.round(sampleRate * duration);
    const buffer = this.context.createBuffer(1, count, sampleRate), data = buffer.getChannelData(0);
    let seed = 71621;
    for (let i = 0; i < count; i++) {
      const time = i / sampleRate, phase = 2 * Math.PI * frequency * time;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const noise = ((seed >>> 8) / 16777216 * 2 - 1) * Math.exp(-time / 0.012) * 0.12;
      const attack = Math.min(1, time / 0.006), decay = Math.exp(-5.8 * time / duration);
      data[i] = 0.22 * (attack * decay * (Math.sin(phase) + .5 * Math.sin(2 * phase) + .23 * Math.sin(3 * phase) + .11 * Math.sin(4 * phase)) + noise);
    }
    return buffer;
  }

  bellBuffer(frequency) {
    const duration = 0.19, sampleRate = this.context.sampleRate, count = Math.round(sampleRate * duration);
    const buffer = this.context.createBuffer(1, count, sampleRate), data = buffer.getChannelData(0);
    for (let i = 0; i < count; i++) {
      const time = i / sampleRate, env = Math.min(1, time / .008) * Math.exp(-4.2 * time / duration);
      data[i] = 0.13 * env * (Math.sin(2 * Math.PI * frequency * time) + .22 * Math.sin(2 * Math.PI * frequency * 2.76 * time));
    }
    return buffer;
  }

  // Same 0.36 s waveform and nine distance steps as the Quest Study 1 chime.
  chimeBuffer(frequency) {
    const duration = .36, sampleRate = this.context.sampleRate;
    const buffer = this.context.createBuffer(1, Math.round(sampleRate * duration), sampleRate);
    const data = buffer.getChannelData(0);
    let seed = 71621, squared = 0;
    for (let i = 0; i < data.length; i++) {
      const time = i / sampleRate;
      const attack = Math.min(1, time / .012), decay = Math.exp(-7 * time / duration);
      const phase = 2 * Math.PI * frequency * time;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const noise = (((seed >>> 8) / 16777216) * 2 - 1) * Math.exp(-time / .012) * .12;
      const value = attack * decay * (Math.sin(phase) + .5 * Math.sin(2 * phase) +
        .23 * Math.sin(3 * phase) + .11 * Math.sin(4 * phase)) + noise;
      data[i] = value; squared += value * value;
    }
    const gain = .12 / Math.sqrt(squared / data.length);
    for (let i = 0; i < data.length; i++) data[i] = Math.max(-1, Math.min(1, data[i] * gain));
    return buffer;
  }

  play(buffer, point, id, onset = 0, gain = 1) {
    if (!this.context) return Promise.resolve(false);
    const c = this.context, source = c.createBufferSource(), panner = c.createPanner(), level = c.createGain();
    source.buffer = buffer;
    panner.panningModel = 'HRTF'; panner.distanceModel = 'inverse';
    panner.refDistance = 1; panner.rolloffFactor = 0;
    panner.positionX.value = point.x; panner.positionY.value = 0; panner.positionZ.value = -point.z;
    level.gain.value = gain;
    source.connect(panner); panner.connect(level); level.connect(this.master);
    const at = c.currentTime + Math.max(0, onset);
    return new Promise(resolve => {
      const voice = { id, source, panner, done: false, finish: null };
      voice.finish = value => {
        if (voice.done) return;
        voice.done = true; this.voices.delete(voice);
        source.disconnect(); panner.disconnect(); level.disconnect();
        this.onActivity([...this.voices].map(v => v.id));
        resolve(value);
      };
      this.voices.add(voice); this.onActivity([...this.voices].map(v => v.id));
      source.onended = () => voice.finish(true);
      source.start(at); source.stop(at + buffer.duration);
    });
  }

  playTap(point, id, frequency = 560) { return this.play(this.tapBuffer(frequency), point, id); }
  playChime(point, id, frequency) { return this.play(this.chimeBuffer(frequency), point, id); }
  waterDropBuffer() {
    const sampleRate = this.context.sampleRate, duration = .18;
    const buffer = this.context.createBuffer(1, Math.round(sampleRate * duration), sampleRate);
    const data = buffer.getChannelData(0);
    let phase = 0;
    for (let i = 0; i < data.length; i++) {
      const t = i / sampleRate;
      phase += 2 * Math.PI * (950 - 510 * Math.min(1, t / .14)) / sampleRate;
      data[i] = .24 * Math.sin(phase) * Math.exp(-27 * t) * Math.min(1, t / .003);
    }
    return buffer;
  }
  playDrop(point, db = 0) {
    if (db <= -65) return Promise.resolve(false);
    return this.play(this.waterDropBuffer(), point, 'path-drop', 0, 10 ** (db / 20));
  }
  setFlute(player, parameters) {
    if (!this.context) return;
    const c = this.context;
    if (!this.flute) {
      const root = c.createOscillator(), overtone = c.createOscillator();
      const mix = c.createGain(), overtoneMix = c.createGain(), panner = c.createPanner();
      root.type = 'sine'; overtone.type = 'sine'; overtoneMix.gain.value = .17;
      panner.panningModel = 'HRTF'; panner.distanceModel = 'inverse'; panner.rolloffFactor = 0;
      root.connect(mix); overtone.connect(overtoneMix); overtoneMix.connect(mix);
      mix.connect(panner); panner.connect(this.master);
      mix.gain.value = 0; root.start(); overtone.start();
      this.flute = { root, overtone, mix, panner };
    }
    const { root, overtone, mix, panner } = this.flute, t = c.currentTime;
    root.frequency.setTargetAtTime(parameters.fluteHz, t, .06);
    overtone.frequency.setTargetAtTime(parameters.fluteHz * 2, t, .06);
    mix.gain.setTargetAtTime(.17 * 10 ** (parameters.fluteDb / 20), t, .07);
    const angle = player.heading + parameters.apparentAngle;
    panner.positionX.setTargetAtTime(player.x + Math.sin(angle), t, .05);
    panner.positionZ.setTargetAtTime(-player.z - Math.cos(angle), t, .05);
  }
  stopFlute() {
    if (!this.flute) return;
    const { root, overtone, mix, panner } = this.flute;
    try { root.stop(); overtone.stop(); } catch {}
    root.disconnect(); overtone.disconnect(); mix.disconnect(); panner.disconnect();
    this.flute = null;
  }
  playClock(hour, point) {
    const buffer = this.clocks.get(`clock-${hour}`);
    if (!buffer) throw new Error(`Korean clock sound ${hour} is unavailable.`);
    return this.play(buffer, point, 'waypoint');
  }
  async playGoal(point) {
    const epoch = this.epoch;
    const first = this.play(this.bellBuffer(880), point, 'goal');
    await sleep(235);
    if (epoch !== this.epoch) return;
    const second = this.play(this.bellBuffer(1175), point, 'goal');
    await Promise.all([first, second]);
  }
  stop() {
    this.epoch++;
    this.stopFlute();
    for (const voice of [...this.voices]) {
      try { voice.source.stop(); } catch {}
      voice.finish(false);
    }
    this.onActivity([]);
  }
}
