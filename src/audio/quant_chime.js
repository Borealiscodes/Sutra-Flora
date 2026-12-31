import { clampInt } from '../engine/fixed_math.js';

// C-major pentatonic frequencies (Hz)
const PENTATONIC_HZ = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];

export class QuantChime {
  constructor() {
    this.ctx = null;
    this.enabled = false;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled && !this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.enabled && this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.enabled;
  }

  // Trigger a soft harmonic chime scaled by Q8.8 output activation
  playResolution(outputQ8, isConflict = false) {
    if (!this.enabled || !this.ctx) return;

    const idx = clampInt(outputQ8 >> 5, 0, PENTATONIC_HZ.length - 1);
    const freq = isConflict ? PENTATONIC_HZ[idx] * 0.9438 : PENTATONIC_HZ[idx];
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.06, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 1.45);
  }
}

