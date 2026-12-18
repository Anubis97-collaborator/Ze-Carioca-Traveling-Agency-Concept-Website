export type SambaVariant =
  | 'samba-copacabana'
  | 'guanabara-aerial'
  | 'tijuca-squawkers'
  | 'bahia-rail-caballeros'
  | 'primary-amazon-expedition';

interface ChordStep {
  bassHz: number;
  voicingHz: number[];
}

interface AquarelaVariantConfig {
  bpm: number;
  leadInstrument: 'flute' | 'brass' | 'guitar';
  transposeRatio: number;
}

// Aquarela do Brasil (Ary Barroso, 1939) in D Major:
// Bar 1: Em9 -> Bar 2: A13(b9) -> Bar 3: D6 -> Bar 4: Dmaj7
// Bar 5: Dm(maj7) -> Bar 6: B7(b13) -> Bar 7: Em9 -> Bar 8: A13 -> D6
const AQUARELA_PROGRESSION: ChordStep[] = [
  { bassHz: 82.41, voicingHz: [246.94, 293.66, 369.99, 440.0] }, // Em9 (E-B-D-F#-A)
  { bassHz: 110.0, voicingHz: [233.08, 277.18, 329.63, 369.99] }, // A13(b9) (Bb-C#-E-F#)
  { bassHz: 73.42, voicingHz: [220.0, 246.94, 293.66, 369.99] }, // D6 (A-B-D-F#)
  { bassHz: 73.42, voicingHz: [220.0, 277.18, 293.66, 369.99] }, // Dmaj7 (A-C#-D-F#)
  { bassHz: 73.42, voicingHz: [220.0, 261.63, 277.18, 349.23] }, // Dm(maj7) chromatic dip (A-C-C#-F)
  { bassHz: 123.47, voicingHz: [246.94, 311.13, 392.0, 440.0] }, // B7(b13) (B-D#-G-A)
  { bassHz: 82.41, voicingHz: [246.94, 293.66, 369.99, 440.0] }, // Em9
  { bassHz: 110.0, voicingHz: [220.0, 277.18, 329.63, 369.99] }, // A13 resolving to D6
];

// Sweeping "Brasil, meu Brasil brasileiro..." 16th-note melodic contour across 8 bars (step 0..15 per bar)
const AQUARELA_MELODY: Array<Array<number | null>> = [
  // Bar 1 (Em9): "Bra-sil..." pickup & soaring F#5 -> E5 -> D5
  [null, null, 493.88, null, 587.33, null, 739.99, null, null, null, 659.25, null, 587.33, null, null, null],
  // Bar 2 (A13b9): "...meu Bra-sil bra-si-lei-ro"
  [659.25, null, 739.99, null, 587.33, null, null, null, 493.88, null, 554.37, null, 587.33, null, null, null],
  // Bar 3 (D6): grand D6 sustain & warm cascade
  [739.99, null, null, null, null, null, 659.25, null, 587.33, null, 493.88, null, 440.0, null, null, null],
  // Bar 4 (Dmaj7): buoyant response
  [587.33, null, null, null, 659.25, null, 739.99, null, 880.0, null, null, null, 739.99, null, null, null],
  // Bar 5 (Dm maj7): expressive F natural chromatic turn
  [698.46, null, null, null, 659.25, null, 587.33, null, 554.37, null, null, null, 587.33, null, null, null],
  // Bar 6 (B7b13): dramatic turn around G4 -> F#4 -> B4
  [622.25, null, null, null, 587.33, null, 493.88, null, 440.0, null, 493.88, null, 587.33, null, null, null],
  // Bar 7 (Em9): lyrical rising sequence
  [659.25, null, null, null, 739.99, null, 659.25, null, 587.33, null, 493.88, null, 440.0, null, null, null],
  // Bar 8 (A13): triumphant cadence into repeat
  [554.37, null, null, null, 587.33, null, 659.25, null, 739.99, null, null, null, 587.33, null, null, null],
];

const VARIANT_CONFIGS: Record<SambaVariant, AquarelaVariantConfig> = {
  'samba-copacabana': {
    bpm: 122,
    leadInstrument: 'brass',
    transposeRatio: 1.0, // Original D Major
  },
  'guanabara-aerial': {
    bpm: 118,
    leadInstrument: 'flute',
    transposeRatio: 1.05946, // Bright Eb Major aerial lift
  },
  'tijuca-squawkers': {
    bpm: 120,
    leadInstrument: 'flute',
    transposeRatio: 0.94387, // Warm C# / Db tropical forest flute
  },
  'bahia-rail-caballeros': {
    bpm: 124,
    leadInstrument: 'guitar',
    transposeRatio: 1.12246, // Radiant E Major Bahian violao & samba-exaltacao
  },
  'primary-amazon-expedition': {
    bpm: 112,
    leadInstrument: 'flute',
    transposeRatio: 0.8909, // Lush low C Major river wind breeze
  },
};

const SURDO_OPEN_STEPS = new Set([8]);
const SURDO_MUFFLED_STEPS = new Set([0, 4, 12]);
const TAMBORIM_STEPS = new Set([0, 3, 6, 8, 10, 14]);
const AGOGO_HIGH_STEPS = new Set([2, 11]);
const AGOGO_LOW_STEPS = new Set([6, 14]);
// Classic Joao Gilberto / samba-exaltacao violao partido-alto comping
const VIOLAO_COMP_STEPS = new Set([0, 3, 6, 10, 13]);

class AquarelaSambaAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private timerId: number | null = null;
  private nextStepTime = 0;
  private stepIndex = 0;
  private barIndex = 0;
  private activeVariant: SambaVariant | null = null;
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
      this.masterGain.gain.value = 0.38;
      this.masterGain.connect(this.ctx.destination);
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.25);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  public unlockAndChime(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    const now = ctx.currentTime + 0.01;
    // Quick "Aquarela do Brasil" opening D6 chime + pickup note
    this.triggerMelodyVoice(ctx, now, 587.33, 'flute', 0.14);
    this.triggerMelodyVoice(ctx, now + 0.11, 739.99, 'flute', 0.24);
    this.triggerViolaoChord(ctx, now, AQUARELA_PROGRESSION[2].voicingHz, 0.09);
    return true;
  }

  public start(variant: SambaVariant) {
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
    this.masterGain.gain.linearRampToValueAtTime(0.38, ctx.currentTime + 0.09);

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
    const config = VARIANT_CONFIGS[this.activeVariant];
    const sixteenthDuration = 60 / config.bpm / 4;
    const lookahead = 0.11;

    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      const swingOffset = this.stepIndex % 2 === 1 ? 0.014 : 0;
      this.scheduleStep(
        this.ctx,
        this.stepIndex,
        this.barIndex,
        this.nextStepTime + swingOffset,
        config
      );
      this.nextStepTime += sixteenthDuration;
      this.stepIndex += 1;
      if (this.stepIndex >= 16) {
        this.stepIndex = 0;
        this.barIndex = (this.barIndex + 1) % AQUARELA_PROGRESSION.length;
      }
    }
  }

  private scheduleStep(
    ctx: AudioContext,
    step: number,
    bar: number,
    time: number,
    config: AquarelaVariantConfig
  ) {
    const chord = AQUARELA_PROGRESSION[bar % AQUARELA_PROGRESSION.length];
    const transpose = config.transposeRatio;

    // 1. Classic samba-exaltacao surdo pulse
    if (SURDO_OPEN_STEPS.has(step)) {
      this.triggerSurdo(ctx, time, true);
    } else if (SURDO_MUFFLED_STEPS.has(step)) {
      this.triggerSurdo(ctx, time, false);
    }

    // 2. Brushed ganza shaker
    const ganzaLevel = step % 4 === 0 ? 0.055 : step % 2 === 0 ? 0.04 : 0.028;
    this.triggerGanza(ctx, time, ganzaLevel);

    // 3. Tamborim partido-alto accent
    if (TAMBORIM_STEPS.has(step)) {
      this.triggerTamborim(ctx, time, step === 0 || step === 8 ? 0.11 : 0.075);
    }

    // 4. Agogo double bell sparkle
    if (AGOGO_HIGH_STEPS.has(step)) {
      this.triggerAgogo(ctx, time, 1174.66 * transpose, 0.045);
    } else if (AGOGO_LOW_STEPS.has(step)) {
      this.triggerAgogo(ctx, time, 880.0 * transpose, 0.04);
    }

    // 5. Lush D6 / Dmaj7 / Em9 acoustic violao comping
    if (VIOLAO_COMP_STEPS.has(step)) {
      const transposedVoicing = chord.voicingHz.map((hz) => hz * transpose);
      this.triggerViolaoChord(ctx, time, transposedVoicing, step === 0 ? 0.08 : 0.055);
    }

    // 6. Sweeping "Aquarela do Brasil" melody line
    const melodyHz = AQUARELA_MELODY[bar % AQUARELA_MELODY.length][step];
    if (melodyHz !== null) {
      this.triggerMelodyVoice(
        ctx,
        time,
        melodyHz * transpose,
        config.leadInstrument,
        0.26
      );
    }
  }

  private triggerSurdo(ctx: AudioContext, time: number, open: boolean) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(open ? 112 : 90, time);
    osc.frequency.exponentialRampToValueAtTime(open ? 52 : 46, time + (open ? 0.18 : 0.08));

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(open ? 0.36 : 0.2, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, time + (open ? 0.26 : 0.11));

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + (open ? 0.28 : 0.12));
  }

  private triggerGanza(ctx: AudioContext, time: number, level: number) {
    if (!this.masterGain || !this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(5400, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(level, time + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.052);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(time);
    src.stop(time + 0.06);
  }

  private triggerTamborim(ctx: AudioContext, time: number, level: number) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(540, time);
    osc.frequency.exponentialRampToValueAtTime(245, time + 0.048);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(level, time + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.07);
  }

  private triggerAgogo(ctx: AudioContext, time: number, freq: number, level: number) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(level, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.13);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.14);
  }

  private triggerViolaoChord(
    ctx: AudioContext,
    time: number,
    voicingHz: number[],
    level: number
  ) {
    voicingHz.forEach((freq, idx) => {
      if (!this.masterGain) return;
      const strumTime = time + idx * 0.008;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, strumTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2100, strumTime);
      filter.frequency.exponentialRampToValueAtTime(880, strumTime + 0.18);

      gain.gain.setValueAtTime(0.001, strumTime);
      gain.gain.linearRampToValueAtTime(level * 0.44, strumTime + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, strumTime + 0.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(strumTime);
      osc.stop(strumTime + 0.22);
    });
  }

  private triggerMelodyVoice(
    ctx: AudioContext,
    time: number,
    freq: number,
    instrument: 'flute' | 'brass' | 'guitar',
    duration: number
  ) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    if (instrument === 'brass') {
      osc.type = 'sawtooth';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1100, time);
      filter.frequency.linearRampToValueAtTime(2100, time + 0.05);
      filter.frequency.exponentialRampToValueAtTime(1250, time + duration);
    } else if (instrument === 'guitar') {
      osc.type = 'triangle';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, time);
      filter.frequency.exponentialRampToValueAtTime(900, time + duration);
    } else {
      // Warm 1940s studio flute
      osc.type = 'sine';
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2800, time);
    }

    osc.frequency.setValueAtTime(freq, time);
    const peak = instrument === 'brass' ? 0.11 : 0.15;
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(peak, time + 0.025);
    gain.gain.setValueAtTime(peak * 0.85, time + duration * 0.65);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + duration + 0.03);
  }
}

export const sambaAudio = new AquarelaSambaAudioEngine();
