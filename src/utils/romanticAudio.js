// Romantic Background Music Engine:
// Supports BOTH a built-in gentle Web Audio API Romantic Nocturne (piano + warm pad)
// AND custom MP3 URLs or local audio files via HTML5 <audio>.

class RomanticAudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.loopTimer = null;
    this.step = 0;

    this.htmlAudio = null;
    this.mode = 'synth'; // 'synth' | 'custom'
    this.isPlaying = false;
    this.volume = 0.55;
    this.songTitle = 'Our Melody — Nocturne in Rose Gold';
  }

  ensureSynthContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playNote({ freq, duration, type = 'sine', gain = 0.08, attack = 0.08, delay = 0 }) {
    const ctx = this.ensureSynthContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gain, now + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.06);
  }

  scheduleBar() {
    if (!this.isPlaying || this.mode !== 'synth') return;

    // Warm romantic Fmaj7 -> G6 -> Em7 -> Am9 progression
    const bars = [
      { bass: 87.31, arp: [174.61, 220.0, 261.63, 329.63, 440.0] },
      { bass: 98.0, arp: [196.0, 246.94, 293.66, 329.63, 392.0] },
      { bass: 82.41, arp: [164.81, 196.0, 246.94, 293.66, 392.0] },
      { bass: 110.0, arp: [220.0, 261.63, 329.63, 392.0, 493.88] },
    ];
    const bar = bars[this.step % bars.length];
    this.step += 1;

    this.playNote({ freq: bar.bass, duration: 4.1, type: 'sine', gain: 0.1, attack: 0.4 });
    bar.arp.forEach((f, idx) => {
      this.playNote({
        freq: f,
        duration: 2.3,
        type: 'sine',
        gain: 0.065,
        attack: 0.06,
        delay: idx * 0.72,
      });
    });

    this.loopTimer = window.setTimeout(() => this.scheduleBar(), 3900);
  }

  play() {
    this.isPlaying = true;
    if (this.mode === 'custom' && this.htmlAudio) {
      this.htmlAudio.volume = this.volume;
      this.htmlAudio.play().catch(() => {});
      return true;
    }
    const ctx = this.ensureSynthContext();
    if (!ctx) return false;
    if (this.masterGain) {
      this.masterGain.gain.linearRampToValueAtTime(this.volume, ctx.currentTime + 0.25);
    }
    if (this.loopTimer) clearTimeout(this.loopTimer);
    this.scheduleBar();
    return true;
  }

  pause() {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.2);
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
      return false;
    }
    this.play();
    return true;
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.htmlAudio) {
      this.htmlAudio.volume = this.volume;
    }
    if (this.ctx && this.masterGain && this.isPlaying) {
      this.masterGain.gain.linearRampToValueAtTime(this.volume, this.ctx.currentTime + 0.1);
    }
  }

  loadCustomSource(src, title) {
    this.pause();
    if (!this.htmlAudio) {
      this.htmlAudio = new Audio();
      this.htmlAudio.loop = true;
    }
    this.htmlAudio.src = src;
    this.htmlAudio.volume = this.volume;
    this.mode = 'custom';
    this.songTitle = title || 'Our Special Song';
    this.play();
    return this.songTitle;
  }

  useBuiltInMelody() {
    this.pause();
    this.mode = 'synth';
    this.songTitle = 'Our Melody — Nocturne in Rose Gold';
    this.play();
    return this.songTitle;
  }
}

export const romanticAudio = new RomanticAudioManager();
