export type MariachiVariant =
  | 'mexico-veracruz'
  | 'mexico-colonial-guanajuato'
  | 'mexico-cdmx'
  | 'mexico-aztec-teotihuacan'
  | 'mexico-mayan-chichen'
  | 'mexico-mayan-coba-tulum';

interface MariachiConfig {
  bpm: number;
  chordProgression: number[][]; // Each chord is [guitarronRootHz, ...vihuelaNotesHz]
  trumpetMelody: Array<[number, number] | null>; // 12 steps per bar, harmonized thirds [leadHz, harmonyHz]
  style: 'jarocho' | 'jalisco' | 'cdmx' | 'mayan';
}

// 12-step 3/4 & 6/8 Mariachi bar (12 eighth/triplet subdivisions per bar)
// Beat 1 = step 0, Beat 2 = step 4, Beat 3 = step 8
const GUITARRON_STEPS = new Set([0, 6]);
const VIHUELA_DOWN_STEPS = new Set([2, 4, 8, 10]);
const VIHUELA_UP_STEPS = new Set([3, 7, 11]);

const MARIACHI_CONFIGS: Record<MariachiVariant, MariachiConfig> = {
  'mexico-veracruz': {
    // Son Jarocho / La Bamba inspired bright C-F-G feel
    bpm: 132,
    style: 'jarocho',
    chordProgression: [
      [130.81, 261.63, 329.63, 392.0], // C major
      [174.61, 261.63, 349.23, 440.0], // F major
      [196.0, 293.66, 392.0, 493.88], // G major
      [174.61, 261.63, 349.23, 440.0], // F major
    ],
    trumpetMelody: [
      [523.25, 392.0],
      null,
      [587.33, 440.0],
      null,
      [659.25, 523.25],
      [698.46, 523.25],
      [783.99, 659.25],
      null,
      [659.25, 523.25],
      null,
      [587.33, 493.88],
      null,
    ],
  },
  'mexico-colonial-guanajuato': {
    // Classic Guadalajara / Jalisco Mariachi Trumpet Fanfare (G - D7 - G)
    bpm: 126,
    style: 'jalisco',
    chordProgression: [
      [98.0, 246.94, 293.66, 392.0], // G major
      [98.0, 246.94, 293.66, 392.0], // G major
      [146.83, 293.66, 369.99, 440.0], // D major
      [146.83, 261.63, 369.99, 440.0], // D7
    ],
    trumpetMelody: [
      [587.33, 493.88],
      [587.33, 493.88],
      [659.25, 523.25],
      null,
      [783.99, 659.25],
      null,
      [659.25, 523.25],
      [587.33, 493.88],
      [783.99, 659.25],
      null,
      [880.0, 739.99],
      null,
    ],
  },
  'mexico-cdmx': {
    // Festive Mexico City Plaza Garibaldi Serenata (A - E7 - D - A)
    bpm: 120,
    style: 'cdmx',
    chordProgression: [
      [110.0, 277.18, 329.63, 440.0], // A major
      [146.83, 293.66, 369.99, 440.0], // D major
      [164.81, 293.66, 329.63, 415.3], // E7
      [110.0, 277.18, 329.63, 440.0], // A major
    ],
    trumpetMelody: [
      [659.25, 554.37],
      null,
      [739.99, 587.33],
      [880.0, 659.25],
      null,
      null,
      [739.99, 587.33],
      null,
      [659.25, 554.37],
      [587.33, 493.88],
      [554.37, 440.0],
      null,
    ],
  },
  'mexico-aztec-teotihuacan': {
    // Regal Valley of Mexico Trumpet & Drum March (D - A7 - G - D)
    bpm: 116,
    style: 'cdmx',
    chordProgression: [
      [146.83, 293.66, 369.99, 440.0], // D major
      [196.0, 293.66, 392.0, 493.88], // G major
      [110.0, 277.18, 329.63, 392.0], // A7
      [146.83, 293.66, 369.99, 440.0], // D major
    ],
    trumpetMelody: [
      [587.33, 440.0],
      null,
      [739.99, 587.33],
      null,
      [880.0, 739.99],
      null,
      [783.99, 659.25],
      [739.99, 587.33],
      [659.25, 554.37],
      null,
      [587.33, 440.0],
      null,
    ],
  },
  'mexico-mayan-chichen': {
    // Yucatan Jarana & Mariachi Brass (F - Bb - C7 - F)
    bpm: 124,
    style: 'mayan',
    chordProgression: [
      [174.61, 261.63, 349.23, 440.0], // F major
      [116.54, 293.66, 349.23, 466.16], // Bb major
      [130.81, 261.63, 329.63, 466.16], // C7
      [174.61, 261.63, 349.23, 440.0], // F major
    ],
    trumpetMelody: [
      [698.46, 523.25],
      null,
      [783.99, 587.33],
      [880.0, 698.46],
      null,
      [783.99, 587.33],
      [698.46, 523.25],
      null,
      [659.25, 523.25],
      null,
      [587.33, 466.16],
      null,
    ],
  },
  'mexico-mayan-coba-tulum': {
    // Coastal Yucatan & Ranchera Guitarron Groove (G - C - D7 - G)
    bpm: 122,
    style: 'mayan',
    chordProgression: [
      [98.0, 246.94, 293.66, 392.0], // G major
      [130.81, 261.63, 329.63, 392.0], // C major
      [146.83, 261.63, 369.99, 440.0], // D7
      [98.0, 246.94, 293.66, 392.0], // G major
    ],
    trumpetMelody: [
      [783.99, 659.25],
      null,
      [739.99, 587.33],
      null,
      [659.25, 523.25],
      [587.33, 493.88],
      [659.25, 523.25],
      null,
      [783.99, 659.25],
      null,
      [880.0, 739.99],
      null,
    ],
  },
};

class MariachiAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private nextStepTime = 0;
  private stepIndex = 0;
  private barIndex = 0;
  private activeVariant: MariachiVariant | null = null;
  private isPlaying = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.36;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public unlockAndChime(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime + 0.01;
    // Quick classic Mariachi harmonized trumpet "Ay-ay-ay!" welcome flourish
    this.triggerTrumpetPair(ctx, now, 587.33, 493.88, 0.11, 0.12);
    this.triggerTrumpetPair(ctx, now + 0.1, 783.99, 659.25, 0.18, 0.14);
    this.triggerGuitarron(ctx, now, 98.0);
    return true;
  }

  public start(variant: MariachiVariant) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    if (this.isPlaying && this.activeVariant === variant) {
      return;
    }

    this.stopImmediate();
    this.activeVariant = variant;
    this.isPlaying = true;
    this.stepIndex = 0;
    this.barIndex = 0;
    this.nextStepTime = ctx.currentTime + 0.025;

    this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
    this.masterGain.gain.setValueAtTime(0.01, ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0.36, ctx.currentTime + 0.08);

    this.scheduler();
    this.timerId = window.setInterval(() => this.scheduler(), 25);
  }

  public stop() {
    if (!this.isPlaying) return;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.08);
    }
    this.isPlaying = false;
    this.activeVariant = null;
  }

  private stopImmediate() {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    this.isPlaying = false;
    this.activeVariant = null;
  }

  private scheduler() {
    if (!this.ctx || !this.isPlaying || !this.activeVariant) return;
    const config = MARIACHI_CONFIGS[this.activeVariant];
    // 12 subdivisions per 3/4 or 6/8 bar (quarter note = 4 steps)
    const stepDuration = 60 / config.bpm / 4;
    const lookahead = 0.11;

    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      this.scheduleStep(this.ctx, this.stepIndex, this.barIndex, this.nextStepTime, config);
      this.nextStepTime += stepDuration;
      this.stepIndex += 1;
      if (this.stepIndex >= 12) {
        this.stepIndex = 0;
        this.barIndex += 1;
      }
    }
  }

  private scheduleStep(
    ctx: AudioContext,
    step: number,
    bar: number,
    time: number,
    config: MariachiConfig
  ) {
    const chord = config.chordProgression[bar % config.chordProgression.length];
    const [guitarronRoot, ...vihuelaNotes] = chord;

    // 1. Acoustic Guitarron deep bass pluck
    if (GUITARRON_STEPS.has(step)) {
      const bassFreq = step === 6 ? guitarronRoot * 1.4983 : guitarronRoot; // Root -> 5th bounce
      this.triggerGuitarron(ctx, time, bassFreq);
    }

    // 2. Vihuela brisk rasgueado chord strums
    if (VIHUELA_DOWN_STEPS.has(step)) {
      this.triggerVihuelaStrum(ctx, time, vihuelaNotes, 0.085, false);
    } else if (VIHUELA_UP_STEPS.has(step)) {
      this.triggerVihuelaStrum(ctx, time, vihuelaNotes, 0.055, true);
    }

    // 3. Harmonized Mariachi Trumpets (with optional marimba/harp shimmer on Veracruz & Mayan)
    const trumpetNotes = config.trumpetMelody[step];
    if (trumpetNotes && (bar % 2 === 0 || step < 6)) {
      const [leadHz, harmonyHz] = trumpetNotes;
      this.triggerTrumpetPair(ctx, time, leadHz, harmonyHz, 0.16, 0.1);
    }

    // 4. Veracruz Son Jarocho harp arpeggio or Mayan wooden marimba accent on beat 3
    if (config.style === 'jarocho' && (step === 1 || step === 5 || step === 9)) {
      this.triggerHarpPluck(ctx, time, vihuelaNotes[step % vihuelaNotes.length] * 2);
    } else if (config.style === 'mayan' && (step === 2 || step === 8)) {
      this.triggerMarimbaTap(ctx, time, vihuelaNotes[step % vihuelaNotes.length] * 2);
    }
  }

  private triggerGuitarron(ctx: AudioContext, time: number, freq: number) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq * 1.03, time);
    osc.frequency.exponentialRampToValueAtTime(freq, time + 0.045);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, time);
    filter.frequency.exponentialRampToValueAtTime(170, time + 0.28);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.36, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.34);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.36);
  }

  private triggerVihuelaStrum(
    ctx: AudioContext,
    time: number,
    notes: number[],
    level: number,
    upstroke: boolean
  ) {
    if (!this.masterGain) return;
    const ordered = upstroke ? [...notes].reverse() : notes;
    ordered.forEach((freq, idx) => {
      if (!this.masterGain) return;
      const strumTime = time + idx * 0.008;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, strumTime);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1650, strumTime);
      filter.Q.setValueAtTime(1.1, strumTime);

      gain.gain.setValueAtTime(0.001, strumTime);
      gain.gain.linearRampToValueAtTime(level * 0.45, strumTime + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.001, strumTime + 0.11);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(strumTime);
      osc.stop(strumTime + 0.12);
    });
  }

  private triggerTrumpetPair(
    ctx: AudioContext,
    time: number,
    leadHz: number,
    harmonyHz: number,
    duration: number,
    level: number
  ) {
    [leadHz, harmonyHz].forEach((freq, idx) => {
      if (!this.masterGain) return;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      // Tiny realistic brass lip-slur attack
      osc.frequency.setValueAtTime(freq * 0.985, time);
      osc.frequency.exponentialRampToValueAtTime(freq, time + 0.028);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(950, time);
      filter.frequency.linearRampToValueAtTime(2200, time + 0.035);
      filter.frequency.exponentialRampToValueAtTime(1350, time + duration);

      const voiceLevel = idx === 0 ? level : level * 0.72;
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(voiceLevel, time + 0.02);
      gain.gain.setValueAtTime(voiceLevel * 0.9, time + duration * 0.7);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + duration + 0.02);
    });
  }

  private triggerHarpPluck(ctx: AudioContext, time: number, freq: number) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.08, time + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.2);
  }

  private triggerMarimbaTap(ctx: AudioContext, time: number, freq: number) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.11, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.16);
  }
}

export const mariachiAudio = new MariachiAudioEngine();
