// lightweight web audio synthesizer creating subtle studio drop and mechanical construct cues with zero audio file downloads

let sharedAudioCtx: AudioContext | null = null;
let noiseBufferCache: AudioBuffer | null = null;

function getAudioContextClass(): typeof AudioContext | null {
  if (typeof window === "undefined") {
    return null;
  }
  const win = window as unknown as {
    AudioContext?: typeof AudioContext;
    webkitAudioContext?: typeof AudioContext;
  };
  return win.AudioContext ?? win.webkitAudioContext ?? null;
}

export function getAudioContext(): AudioContext | null {
  const Ctor = getAudioContextClass();
  if (!Ctor) {
    return null;
  }
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  return sharedAudioCtx;
}

export async function unlockAudioContext(): Promise<AudioContext | null> {
  const ctx = getAudioContext();
  if (!ctx) {
    return null;
  }
  if (ctx.state === "suspended") {
    try {
      await ctx.resume();
    } catch {
      return null;
    }
  }
  return ctx.state === "running" ? ctx : null;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (noiseBufferCache && noiseBufferCache.sampleRate === ctx.sampleRate) {
    return noiseBufferCache;
  }
  const length = Math.floor(ctx.sampleRate * 0.6);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = Math.random() * 2 - 1;
  }
  noiseBufferCache = buffer;
  return buffer;
}

export function playDropDetachCue(): void {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") {
    return;
  }

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  // quiet soft liquid pinch as droplet releases from top surface tension
  osc.type = "sine";
  osc.frequency.setValueAtTime(680, now);
  osc.frequency.exponentialRampToValueAtTime(340, now + 0.045);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.022, now + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.07);
}

export function playDropFloodCue(): void {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") {
    return;
  }

  const now = ctx.currentTime;

  // soft low impact contact thump
  const thump = ctx.createOscillator();
  const thumpGain = ctx.createGain();
  thump.type = "sine";
  thump.frequency.setValueAtTime(135, now);
  thump.frequency.exponentialRampToValueAtTime(48, now + 0.09);

  thumpGain.gain.setValueAtTime(0.001, now);
  thumpGain.gain.linearRampToValueAtTime(0.065, now + 0.008);
  thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

  thump.connect(thumpGain);
  thumpGain.connect(ctx.destination);
  thump.start(now);
  thump.stop(now + 0.12);

  // natural water droplet upward bubble resonance
  const dropOsc = ctx.createOscillator();
  const dropGain = ctx.createGain();
  dropOsc.type = "sine";
  dropOsc.frequency.setValueAtTime(330, now + 0.012);
  dropOsc.frequency.exponentialRampToValueAtTime(1180, now + 0.07);

  dropGain.gain.setValueAtTime(0.0001, now + 0.012);
  dropGain.gain.linearRampToValueAtTime(0.072, now + 0.024);
  dropGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

  dropOsc.connect(dropGain);
  dropGain.connect(ctx.destination);
  dropOsc.start(now + 0.012);
  dropOsc.stop(now + 0.12);

  // gentle crimson liquid spread wash
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(160, now + 0.03);
  filter.frequency.exponentialRampToValueAtTime(620, now + 0.22);
  filter.frequency.exponentialRampToValueAtTime(170, now + 0.52);

  const washGain = ctx.createGain();
  washGain.gain.setValueAtTime(0.0001, now + 0.03);
  washGain.gain.linearRampToValueAtTime(0.042, now + 0.14);
  washGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.54);

  noise.connect(filter);
  filter.connect(washGain);
  washGain.connect(ctx.destination);
  noise.start(now + 0.03);
  noise.stop(now + 0.56);
}

export function playPlateOpenCue(): void {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") {
    return;
  }

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(145, now);
  osc.frequency.exponentialRampToValueAtTime(62, now + 0.11);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(0.055, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.13);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.14);
}

const CONSTRUCT_FREQUENCIES = [523.25, 587.33, 659.25, 783.99] as const;

export function playPieceConstructCue(pieceIndex: number): void {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") {
    return;
  }

  const now = ctx.currentTime;
  const freq = CONSTRUCT_FREQUENCIES[pieceIndex % CONSTRUCT_FREQUENCIES.length];

  // crisp soft snap tone
  const toneOsc = ctx.createOscillator();
  const toneGain = ctx.createGain();
  toneOsc.type = "sine";
  toneOsc.frequency.setValueAtTime(freq, now);

  toneGain.gain.setValueAtTime(0.0001, now);
  toneGain.gain.linearRampToValueAtTime(0.042, now + 0.008);
  toneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

  toneOsc.connect(toneGain);
  toneGain.connect(ctx.destination);
  toneOsc.start(now);
  toneOsc.stop(now + 0.13);

  // delicate mechanical click transient
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(2200 + pieceIndex * 250, now);
  filter.Q.setValueAtTime(2.5, now);

  const clickGain = ctx.createGain();
  clickGain.gain.setValueAtTime(0.025, now);
  clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

  noise.connect(filter);
  filter.connect(clickGain);
  clickGain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.025);
}

export function playSealStampCue(): void {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") {
    return;
  }

  const now = ctx.currentTime;

  const thud = ctx.createOscillator();
  const thudGain = ctx.createGain();
  thud.type = "sine";
  thud.frequency.setValueAtTime(175, now);
  thud.frequency.exponentialRampToValueAtTime(54, now + 0.13);
  thudGain.gain.setValueAtTime(0.001, now);
  thudGain.gain.linearRampToValueAtTime(0.068, now + 0.01);
  thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
  thud.connect(thudGain);
  thudGain.connect(ctx.destination);
  thud.start(now);
  thud.stop(now + 0.17);

  const chime = ctx.createOscillator();
  const chimeGain = ctx.createGain();
  chime.type = "sine";
  chime.frequency.setValueAtTime(1046.5, now);
  chimeGain.gain.setValueAtTime(0.0001, now);
  chimeGain.gain.linearRampToValueAtTime(0.036, now + 0.012);
  chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);
  chime.connect(chimeGain);
  chimeGain.connect(ctx.destination);
  chime.start(now);
  chime.stop(now + 0.36);
}

export function playCurtainLiftCue(): void {
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== "running") {
    return;
  }

  const now = ctx.currentTime;
  const noise = ctx.createBufferSource();
  noise.buffer = getNoiseBuffer(ctx);
  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(240, now);
  filter.frequency.exponentialRampToValueAtTime(1100, now + 0.34);
  filter.Q.setValueAtTime(0.9, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.03, now + 0.1);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(now);
  noise.stop(now + 0.4);
}
