// Dual-Mood Cinematic Web Audio Engine for OPERATION HEARTBREAK
// Act 1 (Comedy): cartoon crying, funny sobbing, comedy violin slide, dramatic sigh, bouncy tragicomedy pizzicato
// Act 2 (Emotional): gentle cinematic piano + warm filtered rain ambience
// Uses pure Web Audio API synthesis so there are zero broken external audio links and instant mobile-safe crossfades.

class CinematicAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.rainGain = null;
    this.rainSource = null;

    this.isEnabled = false;
    this.isMuted = false;
    this.volume = 0.65;
    this.mood = 'none'; // 'comedy' | 'emotional' | 'none'
    this.loopTimer = null;
    this.sfxCooldownUntil = 0;
    this.step = 0;
  }

  initContext() {
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();

        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.volume, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        this.musicGain.connect(this.masterGain);

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.setValueAtTime(0.85, this.ctx.currentTime);
        this.sfxGain.connect(this.masterGain);

        this.rainGain = this.ctx.createGain();
        this.rainGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
        this.rainGain.connect(this.masterGain);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return true;
    } catch {
      return false;
    }
  }

  activateDrama() {
    const ok = this.initContext();
    if (!ok) return false;
    this.isEnabled = true;
    this.isMuted = false;
    this.applyMasterVolume();
    this.setMood('comedy');
    return true;
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.volume > 0 && this.isMuted) {
      this.isMuted = false;
    }
    this.applyMasterVolume();
  }

  toggleMute() {
    if (!this.isEnabled) {
      return this.activateDrama();
    }
    this.isMuted = !this.isMuted;
    this.applyMasterVolume();
    return !this.isMuted;
  }

  applyMasterVolume() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.linearRampToValueAtTime(
      this.isMuted ? 0.0001 : this.volume,
      now + 0.12
    );
  }

  setMood(nextMood) {
    if (this.mood === nextMood) return;
    this.mood = nextMood;

    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }

    if (!this.isEnabled || !this.ctx) return;

    const now = this.ctx.currentTime;

    if (nextMood === 'none') {
      this.fadeMusicTo(0.0001, 0.7);
      this.stopRain(0.7);
      return;
    }

    if (nextMood === 'comedy') {
      this.stopRain(0.5);
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.linearRampToValueAtTime(0.65, now + 0.6);
      this.step = 0;
      this.scheduleComedyBar();
    } else if (nextMood === 'emotional') {
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.linearRampToValueAtTime(0.0001, now + 0.45);
      this.step = 0;
      window.setTimeout(() => {
        if (this.mood === 'emotional' && this.isEnabled) {
          const t = this.ctx.currentTime;
          this.musicGain.gain.cancelScheduledValues(t);
          this.musicGain.gain.linearRampToValueAtTime(0.78, t + 1.2);
          this.scheduleEmotionalBar();
        }
      }, 480);
    }
  }

  fadeMusicTo(target = 0.0001, duration = 0.6) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime;
    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.linearRampToValueAtTime(target, now + duration);
  }

  startRain(targetGain = 0.24) {
    if (!this.isEnabled || !this.ctx || !this.rainGain) return;
    if (!this.rainSource) {
      try {
        const bufferSize = this.ctx.sampleRate * 2;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i += 1) {
          const white = Math.random() * 2 - 1;
          // Soft pink/brownish rain texture
          data[i] = (lastOut + 0.04 * white) / 1.04;
          lastOut = data[i];
          data[i] *= 2.4;
        }
        const src = this.ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;

        const bandpass = this.ctx.createBiquadFilter();
        bandpass.type = 'bandpass';
        bandpass.frequency.setValueAtTime(950, this.ctx.currentTime);
        bandpass.Q.setValueAtTime(0.55, this.ctx.currentTime);

        src.connect(bandpass);
        bandpass.connect(this.rainGain);
        src.start();
        this.rainSource = src;
      } catch {
        return;
      }
    }
    const now = this.ctx.currentTime;
    this.rainGain.gain.cancelScheduledValues(now);
    this.rainGain.gain.linearRampToValueAtTime(targetGain, now + 1.5);
  }

  stopRain(fadeSeconds = 0.8) {
    if (!this.ctx || !this.rainGain) return;
    const now = this.ctx.currentTime;
    this.rainGain.gain.cancelScheduledValues(now);
    this.rainGain.gain.linearRampToValueAtTime(0.0001, now + fadeSeconds);
  }

  playMusicNote({ freq, duration, type = 'sine', gain = 0.08, attack = 0.03, filterFreq = 1600, delay = 0 }) {
    if (!this.ctx || !this.musicGain) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gain, now + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.musicGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  scheduleComedyBar() {
    if (!this.isEnabled || this.mood !== 'comedy') return;

    // Dramatic soap-opera minor pizzicato + sad melodrama piano
    const patterns = [
      { bass: 146.83, notes: [293.66, 349.23, 440.0, 415.3] },
      { bass: 130.81, notes: [261.63, 329.63, 392.0, 349.23] },
      { bass: 116.54, notes: [233.08, 293.66, 349.23, 329.63] },
      { bass: 110.0, notes: [220.0, 277.18, 329.63, 440.0] },
    ];
    const bar = patterns[this.step % patterns.length];
    this.step += 1;

    this.playMusicNote({
      freq: bar.bass,
      duration: 0.65,
      type: 'triangle',
      gain: 0.14,
      attack: 0.02,
      filterFreq: 520,
      delay: 0,
    });

    bar.notes.forEach((f, idx) => {
      this.playMusicNote({
        freq: f,
        duration: 0.55,
        type: 'triangle',
        gain: 0.075,
        attack: 0.015,
        filterFreq: 1800,
        delay: idx * 0.45,
      });
    });

    this.loopTimer = window.setTimeout(() => this.scheduleComedyBar(), 1900);
  }

  scheduleEmotionalBar() {
    if (!this.isEnabled || this.mood !== 'emotional') return;

    // Slow, tender piano progression (Am - F - C - G)
    const chords = [
      { bass: 110.0, arp: [220.0, 261.63, 329.63, 440.0, 392.0] },
      { bass: 87.31, arp: [174.61, 220.0, 261.63, 349.23, 329.63] },
      { bass: 130.81, arp: [261.63, 329.63, 392.0, 523.25, 493.88] },
      { bass: 98.0, arp: [196.0, 246.94, 293.66, 392.0, 329.63] },
    ];
    const bar = chords[this.step % chords.length];
    this.step += 1;

    this.playMusicNote({
      freq: bar.bass,
      duration: 4.2,
      type: 'sine',
      gain: 0.11,
      attack: 0.35,
      filterFreq: 420,
      delay: 0,
    });

    bar.arp.forEach((f, idx) => {
      this.playMusicNote({
        freq: f,
        duration: 2.3,
        type: 'sine',
        gain: 0.07,
        attack: 0.06,
        filterFreq: 1500,
        delay: idx * 0.78,
      });
    });

    this.loopTimer = window.setTimeout(() => this.scheduleEmotionalBar(), 4100);
  }

  // Cooldown guard so multiple loud sound effects never stack simultaneously
  canPlaySfx(minGapMs = 350) {
    if (!this.isEnabled || this.isMuted || !this.ctx || !this.sfxGain) return false;
    const nowMs = performance.now();
    if (nowMs < this.sfxCooldownUntil) return false;
    this.sfxCooldownUntil = nowMs + minGapMs;
    return true;
  }

  playCartoonCry() {
    if (!this.canPlaySfx(650)) return;
    const now = this.ctx.currentTime;
    // Descending cartoonish "wah-wah-wah" sobbing vibrato
    [0, 0.32, 0.64].forEach((offset, idx) => {
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'triangle';
      const startF = 560 - idx * 45;
      osc.frequency.setValueAtTime(startF, now + offset);
      osc.frequency.exponentialRampToValueAtTime(startF * 0.62, now + offset + 0.27);

      env.gain.setValueAtTime(0.001, now + offset);
      env.gain.linearRampToValueAtTime(0.16, now + offset + 0.04);
      env.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.28);

      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(now + offset);
      osc.stop(now + offset + 0.3);
    });
  }

  playComedyViolin() {
    if (!this.canPlaySfx(550)) return;
    const now = this.ctx.currentTime;
    // Dramatic Bollywood/comedy violin slide down
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(740, now);
    osc.frequency.exponentialRampToValueAtTime(290, now + 0.65);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1100, now);
    filter.Q.setValueAtTime(2.2, now);

    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.12, now + 0.08);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.68);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.72);
  }

  playDramaticSigh() {
    if (!this.canPlaySfx(500)) return;
    const now = this.ctx.currentTime;
    const bufferSize = Math.floor(this.ctx.sampleRate * 0.65);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(340, now + 0.6);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.14, now + 0.1);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.62);

    src.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);
    src.start(now);
  }

  playStampSlam() {
    if (!this.canPlaySfx(260)) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(155, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.24);
    env.gain.setValueAtTime(0.28, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.26);
    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  playGavelDoubleStrike() {
    if (!this.canPlaySfx(450)) return;
    [0, 0.24].forEach((offset) => {
      const now = this.ctx.currentTime + offset;
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(195, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.18);
      env.gain.setValueAtTime(0.28, now);
      env.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.22);
    });
  }

  playWarmHealingChord() {
    if (!this.canPlaySfx(500)) return;
    // Warm C major 9 shimmer chord for "One Last Hug" / "Rewrite Our Story"
    [261.63, 329.63, 392.0, 493.88, 587.33].forEach((f, idx) => {
      this.playMusicNote({
        freq: f,
        duration: 3.2,
        type: 'sine',
        gain: 0.085,
        attack: 0.12,
        filterFreq: 2200,
        delay: idx * 0.09,
      });
    });
  }
}

export const cinematicAudio = new CinematicAudioEngine();
