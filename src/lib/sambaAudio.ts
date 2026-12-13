export type SambaVariant =
  | 'samba-copacabana'
  | 'guanabara-aerial'
  | 'tijuca-squawkers'
  | 'bahia-rail-caballeros'
  | 'primary-amazon-expedition';

interface VariantConfig {
  bpm: number;
  chordRoots: number[];
  agogoBase: number;
  swing: number;
}

const VARIANT_CONFIGS: Record<SambaVariant, VariantConfig> = {
  'samba-copacabana': {
    bpm: 118,
    chordRoots: [196.0, 220.0, 246.94, 293.66], // G6 -> A7 -> Bm7 -> D9
    agogoBase: 880,
    swing: 0.018,
  },
  'guanabara-aerial': {
    bpm: 112,
    chordRoots: [220.0, 246.94, 293.66, 329.63], // Breezy A6 / E9 lift
    agogoBase: 987.77,
    swing: 0.014,
  },
  'tijuca-squawkers': {
    bpm: 116,
    chordRoots: [174.61, 196.0, 220.0, 261.63], // Fmaj7 -> G6 tropical canopy
    agogoBase: 783.99,
    swing: 0.02,
  },
  'bahia-rail-caballeros': {
    bpm: 122,
    chordRoots: [261.63, 293.66, 329.63, 392.0], // Bright Bahia C6 / G9 samba-de-roda
    agogoBase: 1046.5,
    swing: 0.022,
  },
  'primary-amazon-expedition': {
    bpm: 106,
    chordRoots: [146.83, 164.81, 196.0, 220.0], // Deep D minor/major river pulse
    agogoBase: 698.46,
    swing: 0.016,
  },
};

// Classic 16-step samba rhythmic patterns (16th-note grid per bar)
// Surdo: muted pick-up on beat 1 (step 0), resonant accent on beat 2 (step 8)
const SURDO_OPEN_STEPS = new Set([8]);
const SURDO_MUFFLED_STEPS = new Set([0, 4, 12]);
// Tamborim telecoteco classic partido-alto / samba cadence
const TAMBORIM_STEPS = new Set([0, 3, 6, 8, 10, 14]);
// Agogo double bell syncopation
const AGOGO_HIGH_STEPS = new Set([2, 7, 11]);
const AGOGO_LOW_STEPS = new Set([5, 13, 15]);
// Cavaquinho strums (syncopated samba comping)
const CAVAQUINHO_STEPS = new Set([0, 3, 6, 10, 13]);

class SambaAudioEngine {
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
    // Cheerful 2-note agogo & cavaquinho welcome cue
    this.triggerAgogo(ctx, now, 784, 0.14);
    this.triggerAgogo(ctx, now + 0.1, 1046.5, 0.16);
    this.triggerCavaquinhoChord(ctx, now, 196, 0.12);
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

    // Smooth fade-in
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
      const swingOffset = this.stepIndex % 2 === 1 ? config.swing : 0;
      this.scheduleStep(this.ctx, this.stepIndex, this.barIndex, this.nextStepTime + swingOffset, config);
      this.nextStepTime += sixteenthDuration;
      this.stepIndex += 1;
      if (this.stepIndex >= 16) {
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
    config: VariantConfig
  ) {
    // 1. Surdo bass drum pulse
    if (SURDO_OPEN_STEPS.has(step)) {
      this.triggerSurdo(ctx, time, true);
    } else if (SURDO_MUFFLED_STEPS.has(step)) {
      this.triggerSurdo(ctx, time, false);
    }

    // 2. Ganzá 16th-note brushed shaker
    const ganzaLevel = step % 4 === 0 ? 0.065 : step % 2 === 0 ? 0.045 : 0.032;
    this.triggerGanza(ctx, time, ganzaLevel);

    // 3. Tamborim sharp accent
    if (TAMBORIM_STEPS.has(step)) {
      this.triggerTamborim(ctx, time, step === 0 || step === 8 ? 0.14 : 0.1);
    }

    // 4. Agogo double bell
    if (AGOGO_HIGH_STEPS.has(step)) {
      this.triggerAgogo(ctx, time, config.agogoBase * 1.25, 0.07);
    } else if (AGOGO_LOW_STEPS.has(step)) {
      this.triggerAgogo(ctx, time, config.agogoBase, 0.065);
    }

    // 5. Classic Cavaquinho / acoustic guitar chord comping
    if (CAVAQUINHO_STEPS.has(step)) {
      const root = config.chordRoots[bar % config.chordRoots.length];
      this.triggerCavaquinhoChord(ctx, time, root, step === 0 ? 0.09 : 0.06);
    }
  }

  private triggerSurdo(ctx: AudioContext, time: number, open: boolean) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(open ? 115 : 92, time);
    osc.frequency.exponentialRampToValueAtTime(open ? 54 : 48, time + (open ? 0.18 : 0.08));

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(open ? 0.42 : 0.24, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, time + (open ? 0.28 : 0.11));

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + (open ? 0.3 : 0.13));
  }

  private triggerGanza(ctx: AudioContext, time: number, level: number) {
    if (!this.masterGain || !this.noiseBuffer) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(5200, time);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(level, time + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.055);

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
    osc.frequency.setValueAtTime(520, time);
    osc.frequency.exponentialRampToValueAtTime(240, time + 0.05);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(level, time + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.065);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.075);
  }

  private triggerAgogo(ctx: AudioContext, time: number, freq: number, level: number) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 1.5, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(level, time + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.14);

    osc.connect(gain);
    overtone.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    overtone.start(time);
    osc.stop(time + 0.16);
    overtone.stop(time + 0.16);
  }

  private triggerCavaquinhoChord(ctx: AudioContext, time: number, rootFreq: number, level: number) {
    if (!this.masterGain) return;
    // Major 6th chord voicing (root, M3, P5, M6) strummed slightly upward
    const ratios = [1, 1.2599, 1.4983, 1.6818];
    ratios.forEach((ratio, idx) => {
      if (!this.masterGain) return;
      const strumTime = time + idx * 0.009;
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(rootFreq * ratio * 2, strumTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, strumTime);
      filter.frequency.exponentialRampToValueAtTime(950, strumTime + 0.14);

      gain.gain.setValueAtTime(0.001, strumTime);
      gain.gain.linearRampToValueAtTime(level * 0.48, strumTime + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.001, strumTime + 0.16);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start(strumTime);
      osc.stop(strumTime + 0.18);
    });
  }
}

export const sambaAudio = new SambaAudioEngine();
