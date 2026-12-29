// Procedural 80s Vice City Radio & SFX engine using Web Audio API
class ViceAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.muted = false;
    this.stationIndex = 0; // 0=Flash FM, 1=Wave 103, 2=Fever 105, 3=Off
    this.playing = false;
    this.stepTimer = null;
    this.step = 0;
    this.engineOsc = null;
    this.engineGain = null;
  }

  ensure() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return true;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.42;
    this.master.connect(this.ctx.destination);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.value = 0.28;
    this.musicGain.connect(this.master);

    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.value = 0.55;
    this.sfxGain.connect(this.master);

    // Subtle retro engine hum
    try {
      this.engineOsc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      this.engineGain = this.ctx.createGain();
      this.engineOsc.type = "sawtooth";
      this.engineOsc.frequency.value = 52;
      filter.type = "lowpass";
      filter.frequency.value = 180;
      this.engineGain.gain.value = 0;
      this.engineOsc.connect(filter);
      filter.connect(this.engineGain);
      this.engineGain.connect(this.sfxGain);
      this.engineOsc.start();
    } catch (_) {}

    return true;
  }

  setMuted(m) {
    this.muted = m;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(m ? 0 : 0.42, this.ctx.currentTime, 0.04);
    }
  }

  toggleMute() {
    this.ensure();
    this.setMuted(!this.muted);
    return this.muted;
  }

  updateEngine(speedRatio, boosting = false) {
    if (!this.ctx || !this.engineOsc || !this.engineGain) return;
    const now = this.ctx.currentTime;
    const targetFreq = 46 + speedRatio * (boosting ? 112 : 76);
    const targetGain = this.muted ? 0 : Math.min(0.11, 0.01 + speedRatio * 0.075);
    this.engineOsc.frequency.setTargetAtTime(targetFreq, now, 0.05);
    this.engineGain.gain.setTargetAtTime(targetGain, now, 0.06);
  }

  startRadio(index = this.stationIndex) {
    if (!this.ensure()) return;
    this.stationIndex = index;
    this.stopRadioLoop();
    if (index === 3) {
      this.playing = false;
      return;
    }
    this.playing = true;
    const bpm = index === 0 ? 118 : index === 1 ? 102 : 108;
    const stepMs = (60 / bpm / 4) * 1000;
    this.step = 0;
    this.stepTimer = window.setInterval(() => this.playMusicStep(), stepMs);
  }

  cycleStation() {
    this.ensure();
    const next = (this.stationIndex + 1) % 4;
    this.startRadio(next);
    this.playSfx("blip");
    return next;
  }

  stopRadioLoop() {
    if (this.stepTimer) {
      clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }

  playMusicStep() {
    if (!this.ctx || this.muted || this.ctx.state !== "running") return;
    const now = this.ctx.currentTime;
    const s = this.step % 32;
    this.step++;

    // Kick drum on 4/4 beats
    if (s % 4 === 0) this.drumKick(now);
    // Gated 80s snare on 2 & 4
    if (s % 8 === 4) this.drumSnare(now, this.stationIndex === 1 ? 0.14 : 0.22);
    // Crisp hi-hat offbeats
    if (s % 2 === 1) this.drumHat(now, s % 4 === 3 ? 0.07 : 0.04);

    if (this.stationIndex === 0) {
      // FLASH FM: Uplifting A-minor -> F -> G -> E synthwave arpeggio
      const bassRoots = [55, 55, 43.65, 43.65, 49, 49, 41.2, 49];
      const root = bassRoots[Math.floor(s / 4)];
      if (s % 2 === 0) this.synthBass(now, root, 0.15, "sawtooth", 380);
      const leadNotes = [
        440, 523.25, 659.25, 523.25, 440, 659.25, 783.99, 659.25,
        349.23, 440, 523.25, 440, 349.23, 523.25, 659.25, 523.25,
        392, 493.88, 587.33, 493.88, 392, 587.33, 659.25, 587.33,
        329.63, 493.88, 659.25, 493.88, 392, 493.88, 587.33, 493.88,
      ];
      if (s % 2 === 0) this.synthPluck(now, leadNotes[s], 0.14, "triangle");
      if (s % 8 === 0) this.synthPad(now, root * 4, 1.35);
    } else if (this.stationIndex === 1) {
      // WAVE 103: Dreamy twilight F-minor night drive
      const bassRoots = [43.65, 43.65, 34.65, 34.65, 38.89, 38.89, 32.7, 38.89];
      const root = bassRoots[Math.floor(s / 4)];
      if (s % 2 === 0) this.synthBass(now, root, 0.19, "sawtooth", 260);
      const melody = [
        349.23, 0, 523.25, 0, 415.3, 0, 523.25, 622.25,
        277.18, 0, 415.3, 0, 349.23, 0, 523.25, 0,
        311.13, 0, 466.16, 0, 392, 0, 466.16, 523.25,
        261.63, 0, 392, 0, 311.13, 0, 392, 0,
      ];
      if (melody[s]) this.synthPluck(now, melody[s], 0.24, "sine");
      if (s % 16 === 0) this.synthPad(now, root * 4, 2.2);
    } else {
      // FEVER 105: Funky Miami synth groove
      const bassLine = [
        73.42, 0, 73.42, 87.31, 0, 98, 87.31, 0,
        65.41, 0, 65.41, 73.42, 0, 87.31, 73.42, 0,
        58.27, 0, 58.27, 65.41, 0, 73.42, 87.31, 0,
        65.41, 0, 73.42, 0, 87.31, 0, 98, 0,
      ];
      if (bassLine[s]) this.synthBass(now, bassLine[s], 0.13, "square", 520);
      const stab = [293.66, 0, 0, 349.23, 0, 0, 440, 0];
      const n = stab[s % 8];
      if (n) this.synthPluck(now, n, 0.11, "sawtooth");
    }
  }

  drumKick(t) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.frequency.setValueAtTime(145, t);
    o.frequency.exponentialRampToValueAtTime(38, t + 0.14);
    g.gain.setValueAtTime(0.45, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
    o.connect(g);
    g.connect(this.musicGain);
    o.start(t);
    o.stop(t + 0.2);
  }

  drumSnare(t, level = 0.2) {
    const bufferSize = this.ctx.sampleRate * 0.14;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const f = this.ctx.createBiquadFilter();
    f.type = "bandpass";
    f.frequency.value = 1850;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(level, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
    src.connect(f);
    f.connect(g);
    g.connect(this.musicGain);
    src.start(t);
    src.stop(t + 0.14);
  }

  drumHat(t, level = 0.05) {
    const bufferSize = this.ctx.sampleRate * 0.035;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    const f = this.ctx.createBiquadFilter();
    f.type = "highpass";
    f.frequency.value = 6500;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(level, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.03);
    src.connect(f);
    f.connect(g);
    g.connect(this.musicGain);
    src.start(t);
    src.stop(t + 0.035);
  }

  synthBass(t, freq, dur, type = "sawtooth", cutoff = 420) {
    const o = this.ctx.createOscillator();
    const f = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    f.type = "lowpass";
    f.frequency.setValueAtTime(cutoff, t);
    f.frequency.exponentialRampToValueAtTime(140, t + dur);
    g.gain.setValueAtTime(0.26, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(f);
    f.connect(g);
    g.connect(this.musicGain);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  synthPluck(t, freq, dur, type = "triangle") {
    const o = this.ctx.createOscillator();
    const f = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    f.type = "lowpass";
    f.frequency.value = 2200;
    g.gain.setValueAtTime(0.11, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(f);
    f.connect(g);
    g.connect(this.musicGain);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  synthPad(t, freq, dur) {
    [1, 1.5].forEach((ratio) => {
      const o = this.ctx.createOscillator();
      const f = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      o.type = "sawtooth";
      o.frequency.value = freq * ratio;
      f.type = "lowpass";
      f.frequency.value = 720;
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(0.04, t + 0.25);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(f);
      f.connect(g);
      g.connect(this.musicGain);
      o.start(t);
      o.stop(t + dur + 0.05);
    });
  }

  playSfx(kind) {
    if (!this.ensure() || this.muted) return;
    const t = this.ctx.currentTime;

    if (kind === "blip") {
      this.tone(t, 660, 880, 0.06, "triangle", 0.14);
    } else if (kind === "open") {
      this.tone(t, 520, 780, 0.09, "triangle", 0.18);
      this.tone(t + 0.06, 780, 1046, 0.12, "sine", 0.15);
    } else if (kind === "package") {
      [587.33, 783.99, 1046.5, 1318.5].forEach((n, i) =>
        this.tone(t + i * 0.06, n, n * 1.01, 0.18, "triangle", 0.22)
      );
    } else if (kind === "passed") {
      // Iconic bright Vice City mission-passed synth fanfare
      const notes = [392, 493.88, 587.33, 783.99];
      notes.forEach((n, i) => this.tone(t + i * 0.09, n, n, 0.55, "sawtooth", 0.11, 1400));
      this.tone(t + 0.36, 987.77, 987.77, 0.7, "triangle", 0.16, 2000);
    } else if (kind === "bump") {
      this.tone(t, 120, 48, 0.12, "sawtooth", 0.22, 340);
    } else if (kind === "cheat") {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) =>
        this.tone(t + i * 0.045, n, n, 0.2, "square", 0.1, 1800)
      );
    }
  }

  tone(t, f1, f2, dur, type, vol, cutoff = 3000) {
    const o = this.ctx.createOscillator();
    const f = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f1, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + dur);
    f.type = "lowpass";
    f.frequency.value = cutoff;
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(f);
    f.connect(g);
    g.connect(this.sfxGain);
    o.start(t);
    o.stop(t + dur + 0.02);
  }
}

export const audio = new ViceAudio();
