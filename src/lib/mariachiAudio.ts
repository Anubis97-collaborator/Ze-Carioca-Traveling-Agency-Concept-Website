export type MariachiVariant =
  | 'mexico-veracruz'
  | 'mexico-colonial-guanajuato'
  | 'mexico-cdmx'
  | 'mexico-aztec-teotihuacan'
  | 'mexico-mayan-chichen'
  | 'mexico-mayan-coba-tulum';

interface MaracasChord {
  bassHz: number;
  guitarNotesHz: number[];
}

interface MaracasConfig {
  bpm: number;
  transposeRatio: number;
  leadTimbre: 'requinto' | 'trumpet-duet';
}

// Alberto Vazquez & Joan Sebastian — "Maracas" (Romantic 6/8 Bolero-Ranchera Serenade)
// Key of A Major ("Llevamos juntos serenata, juntos hasta el balcon aquel...")
// Progression: A -> F#m -> Bm7 -> E7 -> A -> C#m -> D -> E7
const MARACAS_PROGRESSION: MaracasChord[] = [
  { bassHz: 110.0, guitarNotesHz: [220.0, 277.18, 329.63, 440.0] }, // A major
  { bassHz: 92.5, guitarNotesHz: [220.0, 277.18, 369.99, 440.0] }, // F#m
  { bassHz: 123.47, guitarNotesHz: [246.94, 293.66, 369.99, 440.0] }, // Bm7
  { bassHz: 82.41, guitarNotesHz: [246.94, 293.66, 329.63, 415.3] }, // E7
  { bassHz: 110.0, guitarNotesHz: [220.0, 277.18, 329.63, 440.0] }, // A major
  { bassHz: 138.59, guitarNotesHz: [277.18, 329.63, 415.3, 493.88] }, // C#m7
  { bassHz: 146.83, guitarNotesHz: [293.66, 369.99, 440.0, 587.33] }, // D major
  { bassHz: 82.41, guitarNotesHz: [246.94, 293.66, 329.63, 415.3] }, // E7 -> A
];

// 12 subdivisions per 6/8 romantic serenade bar (two dotted-quarter pulses: 0..5, 6..11)
// Harmonized duet contour inspired by "Llevamos juntos serenata / tu la guitarra y yo maracas"
const MARACAS_DUET_MELODY: Array<Array<[number, number] | null>> = [
  // Bar 1 (A): "Lle-va-mos jun-tos se-re-na-ta"
  [null, [554.37, 440.0], null, [659.25, 554.37], null, [659.25, 554.37], [659.25, 554.37], null, [739.99, 587.33], null, [659.25, 554.37], null],
  // Bar 2 (F#m): "...jun-tos has-ta el bal-con a-quel"
  [[554.37, 440.0], null, null, [554.37, 440.0], null, [659.25, 554.37], [587.33, 493.88], null, [554.37, 440.0], null, [493.88, 415.3], null],
  // Bar 3 (Bm7): "...tu la gui-ta-rra y yo ma-ra-cas"
  [null, [493.88, 415.3], null, [587.33, 493.88], null, [659.25, 554.37], [739.99, 587.33], null, [659.25, 554.37], null, [587.33, 493.88], null],
  // Bar 4 (E7): "...e-lla quin-ce y no-so-tros die-ci-seis"
  [[554.37, 440.0], null, [493.88, 415.3], null, [554.37, 440.0], null, [493.88, 392.0], null, null, null, null, null],
  // Bar 5 (A): warm refrain
  [null, [554.37, 440.0], null, [659.25, 554.37], null, [739.99, 587.33], [880.0, 659.25], null, [739.99, 587.33], null, [659.25, 554.37], null],
  // Bar 6 (C#m7): longing ascending response
  [[659.25, 554.37], null, null, [739.99, 587.33], null, [830.61, 659.25], [739.99, 587.33], null, [659.25, 554.37], null, null, null],
  // Bar 7 (D): "con-quis-ta-la, a-ma-la..."
  [[587.33, 440.0], null, [739.99, 587.33], null, [880.0, 659.25], null, [739.99, 587.33], null, [659.25, 554.37], null, [587.33, 493.88], null],
  // Bar 8 (E7 -> A): tender cadential resolution
  [[554.37, 440.0], null, [493.88, 415.3], null, [440.0, 329.63], null, null, null, null, null, null, null],
];

const MARIACHI_CONFIGS: Record<MariachiVariant, MaracasConfig> = {
  'mexico-veracruz': {
    bpm: 78,
    transposeRatio: 0.94387, // Warm Ab / G# coastal ballad serenade
    leadTimbre: 'requinto',
  },
  'mexico-colonial-guanajuato': {
    bpm: 76,
    transposeRatio: 1.0, // Classic Alberto Vazquez A Major
    leadTimbre: 'trumpet-duet',
  },
  'mexico-cdmx': {
    bpm: 75,
    transposeRatio: 1.0, // Garibaldi Plaza serenata in A Major
    leadTimbre: 'requinto',
  },
  'mexico-aztec-teotihuacan': {
    bpm: 74,
    transposeRatio: 0.8909, // Rich G Major ballad arrangement
    leadTimbre: 'trumpet-duet',
  },
  'mexico-mayan-chichen': {
    bpm: 78,
    transposeRatio: 1.05946, // Bb Major tropical twilight serenade
    leadTimbre: 'requinto',
  },
  'mexico-mayan-coba-tulum': {
    bpm: 76,
    transposeRatio: 0.8909, // Warm G Major coastal guitar & maracas
    leadTimbre: 'requinto',
  },
};

// Classic steady "Maracas" bolero-ranchera rhythm in 6/8 (steps 0..11)
const MARACA_ACCENT_STEPS = new Set([0, 6]);
const MARACA_SWAY_STEPS = new Set([2, 4, 8, 10]);
const MARACA_GENTLE_STEPS = new Set([1, 3, 5, 7, 9, 11]);

class MaracasBalladAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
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
    // Signature Maracas shake + warm serenade requinto harmony welcome
    this.triggerMaracaShake(ctx, now, 0.14);
    this.triggerMaracaShake(ctx, now + 0.12, 0.09);
    this.triggerDuetVoice(ctx, now, 554.37, 440.0, 0.16, 'requinto');
    this.triggerDuetVoice(ctx, now + 0.14, 659.25, 554.37, 0.26, 'requinto');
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
    this.masterGain.gain.linearRampToValueAtTime(0.36, ctx.currentTime + 0.1);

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
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.09);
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
    // Gentle 74-78 BPM 6/8 bolero-ranchera pulse (6 eighth-note beats per bar, 12 sixteenth steps)
    const stepDuration = 60 / config.bpm / 4;
    const lookahead = 0.12;

    while (this.nextStepTime < this.ctx.currentTime + lookahead) {
      this.scheduleStep(this.ctx, this.stepIndex, this.barIndex, this.nextStepTime, config);
      this.nextStepTime += stepDuration;
      this.stepIndex += 1;
      if (this.stepIndex >= 12) {
        this.stepIndex = 0;
        this.barIndex = (this.barIndex + 1) % MARACAS_PROGRESSION.length;
      }
    }
  }

  private scheduleStep(
    ctx: AudioContext,
    step: number,
    bar: number,
    time: number,
    config: MaracasConfig
  ) {
    const chord = MARACAS_PROGRESSION[bar % MARACAS_PROGRESSION.length];
    const t = config.transposeRatio;

    // 1. Steady rhythmic Maracas shake ("yo maracas...")
    if (MARACA_ACCENT_STEPS.has(step)) {
      this.triggerMaracaShake(ctx, time, 0.12);
    } else if (MARACA_SWAY_STEPS.has(step)) {
      this.triggerMaracaShake(ctx, time, 0.075);
    } else if (MARACA_GENTLE_STEPS.has(step)) {
      this.triggerMaracaShake(ctx, time, 0.032);
    }

    // 2. Warm acoustic guitarron bass on dotted-quarter beats (step 0 & step 6)
    if (step === 0 || step === 6) {
      const bassHz = (step === 6 ? chord.bassHz * 1.4983 : chord.bassHz) * t;
      this.triggerGuitarron(ctx, time, bassHz);
    }

    // 3. Romantic 6/8 acoustic guitar arpeggio ("tu la guitarra...")
    if (step % 2 === 0) {
      const noteHz = chord.guitarNotesHz[(step / 2) % chord.guitarNotesHz.length] * t;
      this.triggerGuitarArpeggio(ctx, time, noteHz, step === 0 ? 0.095 : 0.07);
    }

    // 4. Harmonized Alberto Vazquez & Joan Sebastian duet serenade melody
    const duetPair = MARACAS_DUET_MELODY[bar % MARACAS_DUET_MELODY.length][step];
    if (duetPair) {
      const [leadHz, harmonyHz] = duetPair;
      this.triggerDuetVoice(
        ctx,
        time,
        leadHz * t,
        harmonyHz * t,
        0.34,
        config.leadTimbre
      );
    }
  }

  private triggerMaracaShake(ctx: AudioContext, time: number, level: number) {
    if (!this.masterGain || !this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    // Bandpass around 4.5-6.5 kHz captures authentic bead-filled wooden maraca swish
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(5600, time);
    filter.Q.setValueAtTime(1.4, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(level, time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.075);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(time);
    src.stop(time + 0.085);
  }

  private triggerGuitarron(ctx: AudioContext, time: number, freq: number) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, time);
    filter.frequency.exponentialRampToValueAtTime(160, time + 0.35);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(0.32, time + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.4);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.42);
  }

  private triggerGuitarArpeggio(ctx: AudioContext, time: number, freq: number, level: number) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1900, time);
    filter.frequency.exponentialRampToValueAtTime(750, time + 0.24);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(level, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.28);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.3);
  }

  private triggerDuetVoice(
    ctx: AudioContext,
    time: number,
    leadHz: number,
    harmonyHz: number,
    duration: number,
    timbre: 'requinto' | 'trumpet-duet'
  ) {
    [leadHz, harmonyHz].forEach((freq, idx) => {
      if (!this.masterGain) return;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = timbre === 'trumpet-duet' ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(timbre === 'trumpet-duet' ? 1450 : 2200, time);
      filter.frequency.exponentialRampToValueAtTime(980, time + duration);

      const level = idx === 0 ? 0.11 : 0.075;
      gain.gain.setValueAtTime(0.001, time);
      gain.gain.linearRampToValueAtTime(level, time + 0.025);
      gain.gain.setValueAtTime(level * 0.85, time + duration * 0.65);
      gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(time);
      osc.stop(time + duration + 0.03);
    });
  }
}

export const mariachiAudio = new MaracasBalladAudioEngine();
