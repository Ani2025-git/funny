// Synthesizes a cinematic, dramatic minor-key orchestral score and courtroom SFX
// using the Web Audio API so audio works reliably without external asset dependencies.

class DramaticAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.loopTimer = null;
    this.activeNodes = [];
    this.stepIndex = 0;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  playTone({ freq, duration, type = 'sine', gain = 0.08, attack = 0.25, filterFreq = 900, delay = 0 }) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFreq, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gain, now + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);

    this.activeNodes.push(osc);
    osc.onended = () => {
      this.activeNodes = this.activeNodes.filter((n) => n !== osc);
    };
  }

  scheduleProgressionBar() {
    if (!this.isPlaying) return;

    // Dramatic D-minor tragic progression: Dm -> Bb -> Gm -> A7
    const chords = [
      { bass: 73.42, pad: [146.83, 174.61, 220.0], melody: [587.33, 523.25, 440.0] },
      { bass: 58.27, pad: [116.54, 174.61, 233.08], melody: [466.16, 440.0, 349.23] },
      { bass: 98.0, pad: [196.0, 233.08, 293.66], melody: [392.0, 440.0, 466.16] },
      { bass: 110.0, pad: [164.81, 207.65, 220.0], melody: [440.0, 415.3, 329.63] },
    ];

    const chord = chords[this.stepIndex % chords.length];
    this.stepIndex += 1;

    // Deep cello/organ bass
    this.playTone({
      freq: chord.bass,
      duration: 3.9,
      type: 'sawtooth',
      gain: 0.11,
      attack: 0.6,
      filterFreq: 320,
    });

    // Warm string pad
    chord.pad.forEach((f) => {
      this.playTone({
        freq: f,
        duration: 3.8,
        type: 'triangle',
        gain: 0.045,
        attack: 0.8,
        filterFreq: 750,
      });
    });

    // Tragic sparse piano/bell notes
    chord.melody.forEach((note, idx) => {
      this.playTone({
        freq: note,
        duration: 1.5,
        type: 'sine',
        gain: 0.038,
        attack: 0.04,
        filterFreq: 1800,
        delay: idx * 1.25,
      });
    });

    this.loopTimer = window.setTimeout(() => {
      this.scheduleProgressionBar();
    }, 3900);
  }

  start() {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.isPlaying) return true;

    this.isPlaying = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.001), now);
    this.masterGain.gain.linearRampToValueAtTime(0.65, now + 0.8);

    this.scheduleProgressionBar();
    return true;
  }

  stop() {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.35);
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  // Heavy gavel / red seal thud sound (plays softly only if audio context is active or unmuted)
  playDramaticStamp() {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(36, now + 0.28);

    env.gain.setValueAtTime(0.35, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.34);
  }
}

export const dramaticAudio = new DramaticAudioEngine();
