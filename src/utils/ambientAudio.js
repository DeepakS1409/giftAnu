// Lightweight Web Audio API ambient pad (OFF by default, never autoplays)

class AmbientAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.oscillators = [];
    this.isPlaying = false;
  }

  start() {
    if (this.isPlaying) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.0001, this.ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.045, this.ctx.currentTime + 1.8);
    master.connect(this.ctx.destination);
    this.masterGain = master;

    // Gentle warm major9 chord frequencies (C4, E4, G4, B4, D5)
    const freqs = [261.63, 329.63, 392.0, 493.88];
    this.oscillators = freqs.map((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const oscGain = this.ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(620, this.ctx.currentTime);

      oscGain.gain.setValueAtTime(0.22 / freqs.length, this.ctx.currentTime);

      osc.connect(filter);
      filter.connect(oscGain);
      oscGain.connect(master);
      osc.start();
      return osc;
    });

    this.isPlaying = true;
  }

  stop() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(
      Math.max(this.masterGain.gain.value, 0.0001),
      now
    );
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);

    const oscsToStop = [...this.oscillators];
    setTimeout(() => {
      oscsToStop.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // ignore already stopped
        }
      });
    }, 650);

    this.oscillators = [];
    this.isPlaying = false;
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }
}

export const ambientAudio = new AmbientAudioEngine();
