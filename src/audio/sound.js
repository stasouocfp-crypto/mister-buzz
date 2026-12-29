class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(flag) {
    this.muted = Boolean(flag);
  }

  playTone(freq, duration = 0.14, type = 'triangle', volume = 0.14, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(volume, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  click() {
    this.playTone(540, 0.06, 'sine', 0.1);
  }

  tick(urgent = false) {
    this.playTone(urgent ? 980 : 620, 0.045, 'square', urgent ? 0.08 : 0.035);
  }

  correct() {
    this.playTone(523.25, 0.12, 'triangle', 0.16, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.16, 0.09);
    this.playTone(783.99, 0.14, 'triangle', 0.16, 0.18);
    this.playTone(1046.5, 0.34, 'triangle', 0.18, 0.28);
  }

  wrong() {
    this.playTone(260, 0.22, 'sawtooth', 0.10, 0);
    this.playTone(196, 0.32, 'sawtooth', 0.10, 0.14);
  }

  timeout() {
    this.playTone(300, 0.15, 'square', 0.08, 0);
    this.playTone(240, 0.28, 'square', 0.08, 0.16);
  }

  lifeline() {
    this.playTone(698, 0.09, 'sine', 0.14, 0);
    this.playTone(880, 0.10, 'sine', 0.14, 0.07);
    this.playTone(1174, 0.22, 'sine', 0.16, 0.14);
  }

  steal() {
    this.playTone(392, 0.10, 'triangle', 0.14, 0);
    this.playTone(523, 0.12, 'triangle', 0.15, 0.08);
    this.playTone(659, 0.24, 'triangle', 0.16, 0.16);
  }

  intro() {
    [392, 493.88, 587.33, 783.99].forEach((f, i) => {
      this.playTone(f, 0.22, 'triangle', 0.14, i * 0.11);
    });
  }

  applause() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const duration = 0.85;
    const sampleRate = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, sampleRate * duration, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const env = Math.sin((i / data.length) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.12;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1400;
    filter.Q.value = 0.7;
    noise.connect(filter);
    filter.connect(ctx.destination);
    noise.start();
  }

  fanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.12, 0.24, 0.36, 0.56, 0.68];
    const durs = [0.11, 0.11, 0.11, 0.18, 0.11, 0.55];
    notes.forEach((f, i) => this.playTone(f, durs[i], 'triangle', 0.18, times[i]));
    this.applause();
  }
}

export const sound = new SoundEngine();
