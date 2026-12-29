/**
 * Lightweight Web Audio API sound effects (no external audio files required).
 */
window.BeeKeeper = window.BeeKeeper || {};

(function (ns) {
  class SoundFX {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }

    ensureContext() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    tone(freq, duration, type = "sine", volume = 0.12, delay = 0) {
      if (this.muted) return;
      this.ensureContext();
      if (!this.ctx) return;

      const now = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }

    playCollect() {
      this.tone(523.25, 0.1, "sine", 0.12, 0);
      this.tone(659.25, 0.14, "sine", 0.12, 0.06);
    }

    playDeposit() {
      this.tone(587.33, 0.1, "triangle", 0.14, 0);
      this.tone(783.99, 0.18, "triangle", 0.14, 0.07);
    }

    playHit() {
      this.tone(180, 0.18, "sawtooth", 0.1, 0);
      this.tone(130, 0.2, "sawtooth", 0.08, 0.08);
    }

    playLevelComplete() {
      this.tone(523.25, 0.12, "triangle", 0.13, 0);
      this.tone(659.25, 0.12, "triangle", 0.13, 0.1);
      this.tone(783.99, 0.14, "triangle", 0.13, 0.2);
      this.tone(1046.5, 0.26, "triangle", 0.14, 0.3);
    }
  }

  ns.SoundFX = SoundFX;
})(window.BeeKeeper);
