import { clamp, dist3D, lerp } from '../core/math.ts';
import type {
  FloorNumber,
  GamePhase,
  HorrorAudioEngine,
  PlayerSnapshot,
  StalkerSnapshot,
  Vec3Like,
} from '../core/types.ts';

type AudioContextCtor = typeof AudioContext;

interface WindowWithWebkitAudio {
  AudioContext?: AudioContextCtor;
  webkitAudioContext?: AudioContextCtor;
}

function getAudioContextCtor(): AudioContextCtor | null {
  const g = globalThis as unknown as WindowWithWebkitAudio;
  return g.AudioContext ?? g.webkitAudioContext ?? null;
}

function createDistortionCurve(amount: number, samples = 2048): Float32Array<ArrayBuffer> {
  const curve = new Float32Array(new ArrayBuffer(samples * 4));
  const k = Math.max(1, amount);
  const deg = Math.PI / 180;
  for (let i = 0; i < samples; i++) {
    const x = (i * 2) / samples - 1;
    curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
  }
  return curve;
}

/**
 * 100% procedural Web Audio API horror soundscape & SFX synthesizer.
 * Zero external audio assets; safely degrades when audio hardware is unavailable.
 */
export class HorrorAudio implements HorrorAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private sfxBus: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private lobbyMusicGain: GainNode | null = null;
  private lobbyEchoInput: GainNode | null = null;

  // Ambient soundscape nodes
  private windFilter: BiquadFilterNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private tensionOscGain: GainNode | null = null;
  private ambientStoppables: AudioScheduledSourceNode[] = [];
  private lobbyExtraNodes: AudioNode[] = [];

  // Reusable noise buffers & waveshaper curve
  private whiteNoiseBuffer: AudioBuffer | null = null;
  private pinkNoiseBuffer: AudioBuffer | null = null;
  private brownNoiseBuffer: AudioBuffer | null = null;
  private distortionCurve: Float32Array<ArrayBuffer> | null = null;

  // State
  private muted = false;
  private disposed = false;
  private audioUnavailable = false;
  private lobbyMusicDucked = false;
  private lobbyMusicActive = false;
  private lobbyNoteTimer = 0.55;
  private lobbyNoteIndex = 0;
  private lobbyAccentTimer = 5.5;
  private lobbyAccentIndex = 0;
  private lastPlayerYaw = Math.PI;
  private heartbeatTimer = 0.2;
  private breathTimer = 0.4;
  private wasExhausted = false;
  private lastSpottedStingAt = -10;
  private stepParity = 0;
  private clockTickTimer = 0.5;
  private dripTimer = 3.2;

  public unlock(): void {
    if (this.disposed || this.audioUnavailable) return;

    if (!this.ctx) {
      this.initContext();
    }
    if (!this.ctx) return;

    if (this.ctx.state !== 'running') {
      try {
        void this.ctx.resume().catch(() => {
          // Silently ignore autoplay blocks in restricted environments
        });
      } catch {
        // Ignore
      }
    }
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (!this.ctx || !this.masterGain) return;
    try {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 0.9, now, 0.03);
    } catch {
      // Ignore
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public getAudioContext(): AudioContext | null {
    return this.ctx;
  }

  public setLobbyMusicDucking(ducked: boolean): void {
    this.lobbyMusicDucked = ducked;
  }

  public isLobbyMusicActive(): boolean {
    return this.lobbyMusicActive && this.isRunning() && !this.muted;
  }

  public playReviveChime(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;
    const notes = [440, 554.37, 659.25];
    notes.forEach((hz, idx) => {
      const t = now + idx * 0.085;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(hz, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.22, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + 0.46);
    });
  }

  public playQuickPing(danger = false): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = danger ? 'sawtooth' : 'sine';
    osc.frequency.setValueAtTime(danger ? 520 : 680, now);
    osc.frequency.exponentialRampToValueAtTime(danger ? 340 : 940, now + 0.14);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(danger ? 0.14 : 0.16, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.25);
  }

  public playCleaverSwing(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // Whooshing steel air-cut noise
    if (this.pinkNoiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.pinkNoiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(420, now);
      bp.frequency.exponentialRampToValueAtTime(1450, now + 0.09);
      bp.frequency.exponentialRampToValueAtTime(260, now + 0.24);
      bp.Q.setValueAtTime(2.2, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.42, now + 0.07);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
      src.connect(bp).connect(g).connect(out);
      src.start(now, Math.random() * 1.5, 0.3);
    }

    // Metallic blade glint ring
    const ring = ctx.createOscillator();
    const rg = ctx.createGain();
    ring.type = 'triangle';
    ring.frequency.setValueAtTime(1240, now + 0.03);
    ring.frequency.exponentialRampToValueAtTime(520, now + 0.22);
    rg.gain.setValueAtTime(0.0001, now + 0.03);
    rg.gain.linearRampToValueAtTime(0.11, now + 0.06);
    rg.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
    ring.connect(rg).connect(out);
    ring.start(now + 0.03);
    ring.stop(now + 0.26);
  }

  public playStalkerHit(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // Deep impact sub-punch
    const sub = ctx.createOscillator();
    const sg = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(140, now);
    sub.frequency.exponentialRampToValueAtTime(34, now + 0.26);
    sg.gain.setValueAtTime(0.0001, now);
    sg.gain.linearRampToValueAtTime(0.68, now + 0.008);
    sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    sub.connect(sg).connect(out);
    sub.start(now);
    sub.stop(now + 0.32);

    // Metallic bite + wet slash crunch
    if (this.whiteNoiseBuffer) {
      const crunch = ctx.createBufferSource();
      crunch.buffer = this.whiteNoiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(980, now);
      bp.Q.setValueAtTime(1.4, now);
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(0.0001, now);
      cg.gain.linearRampToValueAtTime(0.45, now + 0.005);
      cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
      crunch.connect(bp).connect(cg).connect(out);
      crunch.start(now, Math.random() * 1.2, 0.2);
    }
  }

  public playSensePulse(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // Eerie predatory radar thrum
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc2.type = 'sine';
    osc.frequency.setValueAtTime(92, now);
    osc.frequency.exponentialRampToValueAtTime(54, now + 0.72);
    osc2.frequency.setValueAtTime(184, now);
    osc2.frequency.exponentialRampToValueAtTime(112, now + 0.72);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(620, now);
    filter.frequency.exponentialRampToValueAtTime(140, now + 0.72);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.28, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.78);
    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(g).connect(out);
    osc.start(now);
    osc2.start(now);
    osc.stop(now + 0.82);
    osc2.stop(now + 0.82);
  }

  public playCrossbowFire(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // Taut bowstring metallic twang
    const twang = ctx.createOscillator();
    const tg = ctx.createGain();
    twang.type = 'triangle';
    twang.frequency.setValueAtTime(245, now);
    twang.frequency.exponentialRampToValueAtTime(118, now + 0.18);
    tg.gain.setValueAtTime(0.0001, now);
    tg.gain.linearRampToValueAtTime(0.36, now + 0.006);
    tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    twang.connect(tg).connect(out);
    twang.start(now);
    twang.stop(now + 0.24);

    // Sharp bolt zip
    if (this.whiteNoiseBuffer) {
      const zip = ctx.createBufferSource();
      zip.buffer = this.whiteNoiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2400, now);
      bp.frequency.exponentialRampToValueAtTime(920, now + 0.14);
      bp.Q.setValueAtTime(3.0, now);
      const zg = ctx.createGain();
      zg.gain.setValueAtTime(0.0001, now);
      zg.gain.linearRampToValueAtTime(0.28, now + 0.01);
      zg.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
      zip.connect(bp).connect(zg).connect(out);
      zip.start(now, Math.random() * 1.4, 0.18);
    }
  }

  public playShotgunBlast(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // Chest-thumping sub cannon boom
    const sub = ctx.createOscillator();
    const sg = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(165, now);
    sub.frequency.exponentialRampToValueAtTime(28, now + 0.42);
    sg.gain.setValueAtTime(0.0001, now);
    sg.gain.linearRampToValueAtTime(0.88, now + 0.005);
    sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);
    sub.connect(sg).connect(out);
    sub.start(now);
    sub.stop(now + 0.5);

    // Explosive wide-band muzzle crack + hollow manor tail
    if (this.whiteNoiseBuffer) {
      const crack = ctx.createBufferSource();
      crack.buffer = this.whiteNoiseBuffer;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(4200, now);
      lp.frequency.exponentialRampToValueAtTime(260, now + 0.72);
      const cg = ctx.createGain();
      cg.gain.setValueAtTime(0.0001, now);
      cg.gain.linearRampToValueAtTime(0.82, now + 0.004);
      cg.gain.exponentialRampToValueAtTime(0.0001, now + 0.78);
      crack.connect(lp).connect(cg).connect(out);
      crack.start(now, Math.random() * 0.8, 0.82);
    }
  }

  public playDryFire(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1450, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.045);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.18, now + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  public playBoardBreak(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const t = now + i * 0.065;
      if (this.pinkNoiseBuffer) {
        const src = ctx.createBufferSource();
        src.buffer = this.pinkNoiseBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(640 + i * 240, t);
        bp.Q.setValueAtTime(1.6, t);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.45, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
        src.connect(bp).connect(g).connect(out);
        src.start(t, Math.random() * 1.5, 0.2);
      }
    }
  }

  public playBookcaseSlide(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;
    if (this.brownNoiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.brownNoiseBuffer;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(240, now);
      lp.frequency.linearRampToValueAtTime(120, now + 0.85);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.55, now + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.92);
      src.connect(lp).connect(g).connect(out);
      src.start(now, Math.random() * 1.0, 0.95);
    }
  }

  public playChuteSlide(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;
    if (this.pinkNoiseBuffer) {
      const whoosh = ctx.createBufferSource();
      whoosh.buffer = this.pinkNoiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(720, now);
      bp.frequency.exponentialRampToValueAtTime(260, now + 0.5);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.42, now + 0.08);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
      whoosh.connect(bp).connect(g).connect(out);
      whoosh.start(now, Math.random() * 1.2, 0.55);
    }
    // Soft linen-bin landing thud at t + 0.48s
    const thud = ctx.createOscillator();
    const tg = ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(105, now + 0.46);
    thud.frequency.exponentialRampToValueAtTime(34, now + 0.68);
    tg.gain.setValueAtTime(0.0001, now + 0.46);
    tg.gain.linearRampToValueAtTime(0.52, now + 0.48);
    tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
    thud.connect(tg).connect(out);
    thud.start(now + 0.46);
    thud.stop(now + 0.74);
  }

  public playSteamValveShut(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;
    // Squeaking iron wheel + fading pressure hiss
    const squeak = ctx.createOscillator();
    const sqg = ctx.createGain();
    squeak.type = 'sawtooth';
    squeak.frequency.setValueAtTime(420, now);
    squeak.frequency.linearRampToValueAtTime(580, now + 0.16);
    squeak.frequency.linearRampToValueAtTime(340, now + 0.36);
    sqg.gain.setValueAtTime(0.0001, now);
    sqg.gain.linearRampToValueAtTime(0.14, now + 0.06);
    sqg.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    squeak.connect(sqg).connect(out);
    squeak.start(now);
    squeak.stop(now + 0.42);

    if (this.whiteNoiseBuffer) {
      const hiss = ctx.createBufferSource();
      hiss.buffer = this.whiteNoiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(1600, now + 0.15);
      const hg = ctx.createGain();
      hg.gain.setValueAtTime(0.0001, now + 0.15);
      hg.gain.linearRampToValueAtTime(0.32, now + 0.24);
      hg.gain.exponentialRampToValueAtTime(0.0001, now + 1.1);
      hiss.connect(hp).connect(hg).connect(out);
      hiss.start(now + 0.15, Math.random() * 1.0, 1.0);
    }
  }

  public playStalkerStunned(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const lp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(195, now);
    osc.frequency.exponentialRampToValueAtTime(64, now + 0.62);
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(680, now);
    lp.frequency.exponentialRampToValueAtTime(180, now + 0.62);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.36, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.68);
    osc.connect(lp).connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.72);
  }

  public playBreakerCharge(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(75, now);
    osc.frequency.exponentialRampToValueAtTime(240, now + 1.72);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(420, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.18, now + 0.15);
    g.gain.linearRampToValueAtTime(0.28, now + 1.65);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);
    osc.connect(lp).connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 1.82);
  }

  public update(
    dt: number,
    player: PlayerSnapshot,
    stalker: StalkerSnapshot,
    phase: GamePhase,
  ): void {
    if (this.disposed) return;
    const safeDt = clamp(Number.isFinite(dt) ? dt : 0, 0, 0.25);
    this.lastPlayerYaw = player.yaw;

    if (!this.isRunning()) return;
    const ctx = this.ctx!;
    const now = ctx.currentTime;

    // 1. Update continuous ambient wind & dark room drone levels
    if (this.ambientGain && this.droneFilter && this.tensionOscGain && this.windFilter) {
      let targetAmbient = 0.24;
      if (phase === 'playing') targetAmbient = 1.0;
      else if (phase === 'dying') targetAmbient = 0.3;
      else if (phase === 'paused') targetAmbient = 0.16;
      else if (phase === 'dead') targetAmbient = 0.22;
      else if (phase === 'escaped') targetAmbient = 0.12;

      this.ambientGain.gain.setTargetAtTime(targetAmbient, now, 0.22);

      // Subtle eerie harmonic tension swells as Stalker closes in
      const proximity =
        phase === 'playing' ? clamp(1 - (stalker.distanceToPlayer - 2.5) / 13.5, 0, 1) : 0;
      const chaseBoost =
        phase === 'playing' && (stalker.state === 'chase' || stalker.state === 'attacking')
          ? 0.45
          : 0;
      const tension = clamp(proximity + chaseBoost, 0, 1);

      const targetDroneFreq = player.floor === 0 ? lerp(95, 220, tension) : lerp(145, 310, tension);
      const targetTensionGain = phase === 'playing' ? lerp(0.0001, 0.045, tension * tension) : 0.0001;
      const targetWindFreq =
        player.floor === 3 ? 340 : player.floor === 2 ? 255 : player.floor === 1 ? 210 : 120;

      this.droneFilter.frequency.setTargetAtTime(targetDroneFreq, now, 0.25);
      this.tensionOscGain.gain.setTargetAtTime(targetTensionGain, now, 0.25);
      this.windFilter.frequency.setTargetAtTime(targetWindFreq, now, 0.5);

      // Spatial environmental cues during gameplay: 1F Grandfather Clock tick-tock & B1 water drips!
      if (phase === 'playing' && !this.muted && this.sfxBus) {
        if (player.floor === 1) {
          const clockDist = Math.hypot(player.position.x, player.position.z + 9.5);
          if (clockDist < 7.5) {
            this.clockTickTimer -= safeDt;
            if (this.clockTickTimer <= 0) {
              this.clockTickTimer = 0.92;
              const vol = clamp((1 - clockDist / 7.5) * 0.12, 0.01, 0.12);
              const tick = ctx.createOscillator();
              const tg = ctx.createGain();
              tick.type = 'triangle';
              tick.frequency.setValueAtTime(this.stepParity === 0 ? 780 : 620, now);
              tg.gain.setValueAtTime(0.0001, now);
              tg.gain.linearRampToValueAtTime(vol, now + 0.004);
              tg.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);
              tick.connect(tg).connect(this.sfxBus);
              tick.start(now);
              tick.stop(now + 0.04);
              this.stepParity = 1 - this.stepParity;
            }
          }
        } else if (player.floor === 0) {
          this.dripTimer -= safeDt;
          if (this.dripTimer <= 0) {
            this.dripTimer = 2.6 + Math.random() * 3.8;
            const drip = ctx.createOscillator();
            const dg = ctx.createGain();
            drip.type = 'sine';
            const f0 = 920 + Math.random() * 360;
            drip.frequency.setValueAtTime(f0, now);
            drip.frequency.exponentialRampToValueAtTime(f0 * 1.65, now + 0.065);
            dg.gain.setValueAtTime(0.0001, now);
            dg.gain.linearRampToValueAtTime(0.065, now + 0.006);
            dg.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
            drip.connect(dg).connect(this.sfxBus);
            drip.start(now);
            drip.stop(now + 0.1);
          }
        }
      }
    }

    // 1b. Haunting procedural lobby music (active during Title / Waiting Room menu phase)
    if (this.lobbyMusicGain) {
      const wantLobbyMusic = phase === 'menu' && !this.muted;
      this.lobbyMusicActive = wantLobbyMusic;
      const targetLobbyGain = wantLobbyMusic ? (this.lobbyMusicDucked ? 0.16 : 0.34) : 0.0001;
      const fadeTau = wantLobbyMusic ? 0.55 : 0.3;
      this.lobbyMusicGain.gain.setTargetAtTime(targetLobbyGain, now, fadeTau);

      if (wantLobbyMusic) {
        this.lobbyNoteTimer -= safeDt;
        if (this.lobbyNoteTimer <= 0) {
          this.triggerNextLobbyNote();
        }
        this.lobbyAccentTimer -= safeDt;
        if (this.lobbyAccentTimer <= 0) {
          this.triggerNextLobbyAccent();
          this.lobbyAccentTimer = 7.5 + Math.random() * 5.5;
        }
      } else {
        // Gently reset phrase lead-in so returning to lobby begins cleanly
        this.lobbyNoteTimer = Math.min(this.lobbyNoteTimer, 0.75);
      }
    }

    if (this.muted) return;

    // 2. Proximity Heartbeat when Stalker is effectively close during gameplay
    const floorDiff = Math.abs(stalker.floor - player.floor);
    const effectiveHeartbeatDist = stalker.distanceToPlayer + floorDiff * 4.5;
    if (phase === 'playing' && effectiveHeartbeatDist < 16) {
      const distNorm = clamp(1 - (effectiveHeartbeatDist - 2.5) / 13.5, 0, 1);
      const chaseBoost = stalker.state === 'chase' || stalker.state === 'attacking' ? 0.16 : 0;
      const intensity = clamp(distNorm + chaseBoost, 0, 1);
      const bpm = lerp(58, 152, intensity);
      const interval = 60 / bpm;

      this.heartbeatTimer -= safeDt;
      if (this.heartbeatTimer <= 0) {
        const vol = lerp(0.1, 0.78, Math.pow(intensity, 1.3));
        const dubDelay = lerp(0.22, 0.13, intensity);
        this.playHeartbeatPulse(vol, dubDelay);
        this.heartbeatTimer = interval;
      }
    } else {
      this.heartbeatTimer = Math.min(this.heartbeatTimer, 0.15);
    }

    // 3. Stamina Heavy Breathing when low or recovering after sprint
    if (phase === 'playing') {
      if (player.stamina < 32) {
        this.wasExhausted = true;
      } else if (player.stamina > 52) {
        this.wasExhausted = false;
      }

      const needsBreath = player.stamina < 32 || (this.wasExhausted && player.stamina < 48);
      if (needsBreath) {
        const fatigue = clamp((48 - player.stamina) / 48, 0.15, 1);
        const interval = lerp(1.65, 0.98, fatigue);
        this.breathTimer -= safeDt;
        if (this.breathTimer <= 0) {
          const hidingDamp = player.hidingSpotId ? 0.58 : 1.0;
          this.playBreathCycle(lerp(0.06, 0.22, fatigue) * hidingDamp, fatigue);
          this.breathTimer = interval;
        }
      } else {
        this.breathTimer = Math.min(this.breathTimer, 0.25);
      }
    }
  }

  public playPlayerFootstep(sprinting: boolean): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    this.stepParity = 1 - this.stepParity;
    const pitchJitter = 0.92 + Math.random() * 0.16 + (this.stepParity === 0 ? -0.04 : 0.04);
    const level = sprinting ? 0.36 : 0.17;

    // Hollow wooden floor thump
    const thumpOsc = ctx.createOscillator();
    const thumpGain = ctx.createGain();
    thumpOsc.type = 'triangle';
    const startHz = (sprinting ? 132 : 108) * pitchJitter;
    const endHz = (sprinting ? 46 : 42) * pitchJitter;
    thumpOsc.frequency.setValueAtTime(startHz, now);
    thumpOsc.frequency.exponentialRampToValueAtTime(endHz, now + 0.08);
    thumpGain.gain.setValueAtTime(0.0001, now);
    thumpGain.gain.linearRampToValueAtTime(level * 0.85, now + 0.007);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
    thumpOsc.connect(thumpGain).connect(out);
    thumpOsc.start(now);
    thumpOsc.stop(now + 0.11);

    // Sole scuff & floor impact transient
    if (this.pinkNoiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.pinkNoiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime((sprinting ? 460 : 280) * pitchJitter, now);
      filter.Q.setValueAtTime(sprinting ? 1.4 : 1.8, now);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.0001, now);
      nGain.gain.linearRampToValueAtTime(level * 0.72, now + 0.006);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + (sprinting ? 0.095 : 0.075));
      noise.connect(filter).connect(nGain).connect(out);
      noise.start(now, Math.random() * 2.5, 0.12);
    }

    // Occasional faint wooden floorboard creak overtone
    if (Math.random() < (sprinting ? 0.55 : 0.32)) {
      const creak = ctx.createOscillator();
      const creakFilter = ctx.createBiquadFilter();
      const creakGain = ctx.createGain();
      creak.type = 'sawtooth';
      const baseCreak = (310 + Math.random() * 190) * pitchJitter;
      creak.frequency.setValueAtTime(baseCreak, now + 0.015);
      creak.frequency.exponentialRampToValueAtTime(baseCreak * 0.78, now + 0.14);
      creakFilter.type = 'bandpass';
      creakFilter.frequency.setValueAtTime(baseCreak * 1.4, now + 0.015);
      creakFilter.Q.setValueAtTime(10, now + 0.015);
      creakGain.gain.setValueAtTime(0.0001, now + 0.015);
      creakGain.gain.linearRampToValueAtTime(level * 0.11, now + 0.04);
      creakGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
      creak.connect(creakFilter).connect(creakGain).connect(out);
      creak.start(now + 0.015);
      creak.stop(now + 0.16);
    }
  }

  public playStalkerFootstep(
    stalkerPos: Vec3Like,
    stalkerFloor: FloorNumber,
    playerPos: Vec3Like,
    playerFloor: FloorNumber,
  ): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    const dist = dist3D(stalkerPos, playerPos);
    const attenuation = 1 / (1 + dist * 0.18);
    if (attenuation < 0.03) return;

    const sameFloor = stalkerFloor === playerFloor;
    const pitchJitter = 0.9 + Math.random() * 0.2;

    // Cross-floor occlusion lowpass filter
    const occlusionFilter = ctx.createBiquadFilter();
    occlusionFilter.type = 'lowpass';
    occlusionFilter.frequency.setValueAtTime(sameFloor ? 1800 : 260, now);
    occlusionFilter.Q.setValueAtTime(sameFloor ? 0.9 : 1.35, now);

    // Stereo panning based on player's right vector
    const dx = stalkerPos.x - playerPos.x;
    const dz = stalkerPos.z - playerPos.z;
    const horizDist = Math.hypot(dx, dz);
    let panValue = 0;
    if (horizDist > 0.05) {
      const rightX = Math.cos(this.lastPlayerYaw);
      const rightZ = -Math.sin(this.lastPlayerYaw);
      panValue = clamp((dx * rightX + dz * rightZ) / horizDist, -0.85, 0.85);
    }

    const stepGain = ctx.createGain();
    const floorBoost = sameFloor ? 1.0 : 0.86;
    stepGain.gain.setValueAtTime(attenuation * floorBoost * 0.82, now);

    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(panValue, now);
      occlusionFilter.connect(panner).connect(stepGain).connect(out);
    } else {
      occlusionFilter.connect(stepGain).connect(out);
    }

    // Heavy boot sub-impact
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(84 * pitchJitter, now);
    subOsc.frequency.exponentialRampToValueAtTime(28, now + 0.17);
    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.linearRampToValueAtTime(0.95, now + 0.01);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
    subOsc.connect(subGain).connect(occlusionFilter);
    subOsc.start(now);
    subOsc.stop(now + 0.22);

    // Heavy wood resonance boom (extra ominous from upstairs/downstairs)
    if (this.brownNoiseBuffer) {
      const boom = ctx.createBufferSource();
      boom.buffer = this.brownNoiseBuffer;
      const boomFilter = ctx.createBiquadFilter();
      boomFilter.type = 'bandpass';
      boomFilter.frequency.setValueAtTime((sameFloor ? 150 : 105) * pitchJitter, now);
      boomFilter.Q.setValueAtTime(1.5, now);
      const boomGain = ctx.createGain();
      boomGain.gain.setValueAtTime(0.0001, now);
      boomGain.gain.linearRampToValueAtTime(0.85, now + 0.012);
      boomGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
      boom.connect(boomFilter).connect(boomGain).connect(occlusionFilter);
      boom.start(now, Math.random() * 2.5, 0.22);
    }

    // Boot heel & grit detail (heard clearly on same floor, muffled through ceiling)
    if (this.pinkNoiseBuffer) {
      const heel = ctx.createBufferSource();
      heel.buffer = this.pinkNoiseBuffer;
      const heelFilter = ctx.createBiquadFilter();
      heelFilter.type = 'bandpass';
      heelFilter.frequency.setValueAtTime(760 * pitchJitter, now);
      heelFilter.Q.setValueAtTime(1.2, now);
      const heelGain = ctx.createGain();
      heelGain.gain.setValueAtTime(0.0001, now);
      heelGain.gain.linearRampToValueAtTime(0.45, now + 0.005);
      heelGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
      heel.connect(heelFilter).connect(heelGain).connect(occlusionFilter);
      heel.start(now, Math.random() * 2.5, 0.12);
    }
  }

  public playDoorCreak(distance: number): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    const atten = 1 / (1 + Math.max(0, distance) * 0.22);
    if (atten < 0.03) return;

    const dur = 0.58 + Math.random() * 0.18;
    const master = ctx.createGain();
    master.gain.setValueAtTime(atten * 0.42, now);
    master.connect(out);

    // Resonant rusty hinge groan with subtle FM warble
    const carrier = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    const bp1 = ctx.createBiquadFilter();
    const bp2 = ctx.createBiquadFilter();
    const env = ctx.createGain();

    const f0 = 185 + Math.random() * 55;
    carrier.type = 'sawtooth';
    carrier.frequency.setValueAtTime(f0, now);
    carrier.frequency.exponentialRampToValueAtTime(f0 * 1.62, now + dur * 0.42);
    carrier.frequency.exponentialRampToValueAtTime(f0 * 0.82, now + dur);

    mod.type = 'sine';
    mod.frequency.setValueAtTime(16 + Math.random() * 8, now);
    modGain.gain.setValueAtTime(24, now);
    mod.connect(modGain).connect(carrier.frequency);

    bp1.type = 'bandpass';
    bp1.frequency.setValueAtTime(480, now);
    bp1.frequency.linearRampToValueAtTime(760, now + dur * 0.5);
    bp1.Q.setValueAtTime(8.5, now);

    bp2.type = 'bandpass';
    bp2.frequency.setValueAtTime(1280, now);
    bp2.Q.setValueAtTime(10, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.55, now + 0.08);
    env.gain.setValueAtTime(0.42, now + dur * 0.6);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    carrier.connect(bp1).connect(env);
    carrier.connect(bp2).connect(env);
    env.connect(master);

    carrier.start(now);
    mod.start(now);
    carrier.stop(now + dur + 0.03);
    mod.stop(now + dur + 0.03);

    // Soft wooden frame friction noise
    if (this.pinkNoiseBuffer) {
      const fric = ctx.createBufferSource();
      fric.buffer = this.pinkNoiseBuffer;
      const fFilter = ctx.createBiquadFilter();
      fFilter.type = 'bandpass';
      fFilter.frequency.setValueAtTime(340, now);
      fFilter.Q.setValueAtTime(2.5, now);
      const fGain = ctx.createGain();
      fGain.gain.setValueAtTime(0.0001, now);
      fGain.gain.linearRampToValueAtTime(0.24, now + 0.07);
      fGain.gain.exponentialRampToValueAtTime(0.0001, now + dur * 0.9);
      fric.connect(fFilter).connect(fGain).connect(master);
      fric.start(now, Math.random() * 2.0, dur);
    }
  }

  public playDrawerSlide(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // Dry wooden friction scrape
    if (this.pinkNoiseBuffer) {
      const scrape = ctx.createBufferSource();
      scrape.buffer = this.pinkNoiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(480, now);
      bp.frequency.linearRampToValueAtTime(790, now + 0.14);
      bp.frequency.linearRampToValueAtTime(420, now + 0.25);
      bp.Q.setValueAtTime(3.2, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.32, now + 0.03);
      g.gain.setValueAtTime(0.26, now + 0.18);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.27);
      scrape.connect(bp).connect(g).connect(out);
      scrape.start(now, Math.random() * 2.5, 0.3);
    }

    // Wooden drawer rail stop knock
    const stopTime = now + 0.2;
    const knock = ctx.createOscillator();
    const kGain = ctx.createGain();
    knock.type = 'triangle';
    knock.frequency.setValueAtTime(165, stopTime);
    knock.frequency.exponentialRampToValueAtTime(68, stopTime + 0.055);
    kGain.gain.setValueAtTime(0.0001, stopTime);
    kGain.gain.linearRampToValueAtTime(0.2, stopTime + 0.006);
    kGain.gain.exponentialRampToValueAtTime(0.0001, stopTime + 0.065);
    knock.connect(kGain).connect(out);
    knock.start(stopTime);
    knock.stop(stopTime + 0.08);
  }

  public playItemPickup(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // Tactile wooden/fabric grab tap
    const tap = ctx.createOscillator();
    const tapGain = ctx.createGain();
    tap.type = 'triangle';
    tap.frequency.setValueAtTime(640, now);
    tap.frequency.exponentialRampToValueAtTime(240, now + 0.04);
    tapGain.gain.setValueAtTime(0.0001, now);
    tapGain.gain.linearRampToValueAtTime(0.2, now + 0.004);
    tapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);
    tap.connect(tapGain).connect(out);
    tap.start(now);
    tap.stop(now + 0.06);

    // Subtle metallic tool clink
    const clink = ctx.createOscillator();
    const cGain = ctx.createGain();
    clink.type = 'sine';
    clink.frequency.setValueAtTime(1980, now + 0.02);
    clink.frequency.exponentialRampToValueAtTime(1720, now + 0.09);
    cGain.gain.setValueAtTime(0.0001, now + 0.02);
    cGain.gain.linearRampToValueAtTime(0.11, now + 0.025);
    cGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
    clink.connect(cGain).connect(out);
    clink.start(now + 0.02);
    clink.stop(now + 0.11);
  }

  public playItemDrop(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // Loud metallic clatter + bounce thuds (designed to feel loud & risky!)
    const impacts = [
      { delay: 0, gain: 0.72, pitch: 1.0 },
      { delay: 0.125, gain: 0.42, pitch: 1.16 },
      { delay: 0.22, gain: 0.2, pitch: 1.28 },
    ];

    for (const imp of impacts) {
      const t = now + imp.delay;

      // Floor thud
      const thud = ctx.createOscillator();
      const thudGain = ctx.createGain();
      thud.type = 'triangle';
      thud.frequency.setValueAtTime(145 * imp.pitch, t);
      thud.frequency.exponentialRampToValueAtTime(44, t + 0.09);
      thudGain.gain.setValueAtTime(0.0001, t);
      thudGain.gain.linearRampToValueAtTime(imp.gain * 0.65, t + 0.005);
      thudGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      thud.connect(thudGain).connect(out);
      thud.start(t);
      thud.stop(t + 0.12);

      // Inharmonic metallic clatter overtones
      const partials = [587, 932, 1480, 2240];
      for (let i = 0; i < partials.length; i++) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = i % 2 === 0 ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(partials[i] * imp.pitch, t);
        const decay = 0.22 / (1 + i * 0.45);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime((imp.gain * 0.22) / (1 + i * 0.5), t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + decay);
        osc.connect(g).connect(out);
        osc.start(t);
        osc.stop(t + decay + 0.02);
      }

      // Crisp impact burst
      if (this.whiteNoiseBuffer) {
        const burst = ctx.createBufferSource();
        burst.buffer = this.whiteNoiseBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1600 * imp.pitch, t);
        bp.Q.setValueAtTime(1.8, t);
        const bGain = ctx.createGain();
        bGain.gain.setValueAtTime(0.0001, t);
        bGain.gain.linearRampToValueAtTime(imp.gain * 0.42, t + 0.003);
        bGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
        burst.connect(bp).connect(bGain).connect(out);
        burst.start(t, Math.random() * 1.2, 0.08);
      }
    }
  }

  public playPryCrate(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // 1. Crowbar steel bite against nail/wood
    const bite = ctx.createOscillator();
    const biteGain = ctx.createGain();
    bite.type = 'triangle';
    bite.frequency.setValueAtTime(1320, now);
    bite.frequency.exponentialRampToValueAtTime(640, now + 0.09);
    biteGain.gain.setValueAtTime(0.0001, now);
    biteGain.gain.linearRampToValueAtTime(0.28, now + 0.004);
    biteGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
    bite.connect(biteGain).connect(out);
    bite.start(now);
    bite.stop(now + 0.12);

    // 2. Straining plank wood groan
    const strain = ctx.createOscillator();
    const strainFilter = ctx.createBiquadFilter();
    const strainGain = ctx.createGain();
    strain.type = 'sawtooth';
    strain.frequency.setValueAtTime(165, now + 0.05);
    strain.frequency.exponentialRampToValueAtTime(280, now + 0.34);
    strainFilter.type = 'bandpass';
    strainFilter.frequency.setValueAtTime(520, now + 0.05);
    strainFilter.Q.setValueAtTime(6, now + 0.05);
    strainGain.gain.setValueAtTime(0.0001, now + 0.05);
    strainGain.gain.linearRampToValueAtTime(0.22, now + 0.14);
    strainGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
    strain.connect(strainFilter).connect(strainGain).connect(out);
    strain.start(now + 0.05);
    strain.stop(now + 0.4);

    // 3. Sharp splintering wood cracks
    const cracks = [
      { delay: 0.25, freq: 980, gain: 0.62 },
      { delay: 0.38, freq: 1380, gain: 0.72 },
      { delay: 0.49, freq: 820, gain: 0.56 },
    ];
    for (const crack of cracks) {
      const t = now + crack.delay;
      if (this.whiteNoiseBuffer) {
        const src = ctx.createBufferSource();
        src.buffer = this.whiteNoiseBuffer;
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(crack.freq, t);
        bp.Q.setValueAtTime(2.2, t);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(crack.gain, t + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
        src.connect(bp).connect(g).connect(out);
        src.start(t, Math.random() * 1.2, 0.1);
      }

      const snap = ctx.createOscillator();
      const sGain = ctx.createGain();
      snap.type = 'square';
      snap.frequency.setValueAtTime(crack.freq * 0.45, t);
      snap.frequency.exponentialRampToValueAtTime(95, t + 0.065);
      sGain.gain.setValueAtTime(0.0001, t);
      sGain.gain.linearRampToValueAtTime(crack.gain * 0.38, t + 0.004);
      sGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
      snap.connect(sGain).connect(out);
      snap.start(t);
      snap.stop(t + 0.085);
    }

    // 4. Final wooden plank drop on floor
    const dropTime = now + 0.64;
    const drop = ctx.createOscillator();
    const dropGain = ctx.createGain();
    drop.type = 'triangle';
    drop.frequency.setValueAtTime(125, dropTime);
    drop.frequency.exponentialRampToValueAtTime(42, dropTime + 0.14);
    dropGain.gain.setValueAtTime(0.0001, dropTime);
    dropGain.gain.linearRampToValueAtTime(0.45, dropTime + 0.008);
    dropGain.gain.exponentialRampToValueAtTime(0.0001, dropTime + 0.16);
    drop.connect(dropGain).connect(out);
    drop.start(dropTime);
    drop.stop(dropTime + 0.18);
  }

  public playBreakerSwitch(powerOn: boolean): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // Heavy industrial lever relay clunk
    const clunk = ctx.createOscillator();
    const clunkGain = ctx.createGain();
    clunk.type = 'triangle';
    clunk.frequency.setValueAtTime(130, now);
    clunk.frequency.exponentialRampToValueAtTime(38, now + 0.12);
    clunkGain.gain.setValueAtTime(0.0001, now);
    clunkGain.gain.linearRampToValueAtTime(0.65, now + 0.006);
    clunkGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    clunk.connect(clunkGain).connect(out);
    clunk.start(now);
    clunk.stop(now + 0.16);

    // Steel contact latch snap
    if (this.whiteNoiseBuffer) {
      const snap = ctx.createBufferSource();
      snap.buffer = this.whiteNoiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1850, now);
      bp.Q.setValueAtTime(2.6, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.42, now + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
      snap.connect(bp).connect(g).connect(out);
      snap.start(now, Math.random() * 1.1, 0.07);
    }

    if (!powerOn) return;

    // Rising electrical 60Hz/120Hz hum + arc crackle
    const hum1 = ctx.createOscillator();
    const hum2 = ctx.createOscillator();
    const humFilter = ctx.createBiquadFilter();
    const humGain = ctx.createGain();
    hum1.type = 'sawtooth';
    hum2.type = 'triangle';
    hum1.frequency.setValueAtTime(52, now + 0.05);
    hum1.frequency.exponentialRampToValueAtTime(60, now + 0.45);
    hum2.frequency.setValueAtTime(104, now + 0.05);
    hum2.frequency.exponentialRampToValueAtTime(120, now + 0.45);
    humFilter.type = 'lowpass';
    humFilter.frequency.setValueAtTime(420, now + 0.05);
    humGain.gain.setValueAtTime(0.0001, now + 0.05);
    humGain.gain.linearRampToValueAtTime(0.32, now + 0.35);
    humGain.gain.setValueAtTime(0.24, now + 1.0);
    humGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);
    hum1.connect(humFilter);
    hum2.connect(humFilter);
    humFilter.connect(humGain).connect(out);
    hum1.start(now + 0.05);
    hum2.start(now + 0.05);
    hum1.stop(now + 1.6);
    hum2.stop(now + 1.6);

    // Distant iron shutter chain-grind & motor lift
    const grindStart = now + 0.22;
    const grindDur = 1.25;
    if (this.pinkNoiseBuffer) {
      const grind = ctx.createBufferSource();
      grind.buffer = this.pinkNoiseBuffer;
      grind.loop = true;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(340, grindStart);
      bp.frequency.linearRampToValueAtTime(520, grindStart + grindDur);
      bp.Q.setValueAtTime(3.0, grindStart);

      const rattleLfo = ctx.createOscillator();
      const rattleDepth = ctx.createGain();
      const grindGain = ctx.createGain();
      rattleLfo.type = 'square';
      rattleLfo.frequency.setValueAtTime(14, grindStart);
      rattleDepth.gain.setValueAtTime(0.14, grindStart);

      grindGain.gain.setValueAtTime(0.0001, grindStart);
      grindGain.gain.linearRampToValueAtTime(0.38, grindStart + 0.14);
      grindGain.gain.setValueAtTime(0.32, grindStart + grindDur - 0.18);
      grindGain.gain.exponentialRampToValueAtTime(0.0001, grindStart + grindDur);

      rattleLfo.connect(rattleDepth).connect(grindGain.gain);
      grind.connect(bp).connect(grindGain).connect(out);

      grind.start(grindStart);
      rattleLfo.start(grindStart);
      grind.stop(grindStart + grindDur + 0.03);
      rattleLfo.stop(grindStart + grindDur + 0.03);
    }

    // Heavy iron shutter top-stop clank
    const stopAt = grindStart + grindDur - 0.04;
    const stopOsc = ctx.createOscillator();
    const stopGain = ctx.createGain();
    stopOsc.type = 'triangle';
    stopOsc.frequency.setValueAtTime(180, stopAt);
    stopOsc.frequency.exponentialRampToValueAtTime(55, stopAt + 0.16);
    stopGain.gain.setValueAtTime(0.0001, stopAt);
    stopGain.gain.linearRampToValueAtTime(0.45, stopAt + 0.008);
    stopGain.gain.exponentialRampToValueAtTime(0.0001, stopAt + 0.18);
    stopOsc.connect(stopGain).connect(out);
    stopOsc.start(stopAt);
    stopOsc.stop(stopAt + 0.2);
  }

  public playCutChain(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // 1. Sharp steel bolt-cutter shear SNAP
    const snapTime = now + 0.04;
    if (this.whiteNoiseBuffer) {
      const shear = ctx.createBufferSource();
      shear.buffer = this.whiteNoiseBuffer;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(1400, snapTime);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, snapTime);
      g.gain.linearRampToValueAtTime(0.85, snapTime + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, snapTime + 0.09);
      shear.connect(hp).connect(g).connect(out);
      shear.start(snapTime, Math.random() * 1.1, 0.11);
    }

    const ringFreqs = [2480, 3720, 1620];
    for (let i = 0; i < ringFreqs.length; i++) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = i === 0 ? 'sawtooth' : 'sine';
      osc.frequency.setValueAtTime(ringFreqs[i], snapTime);
      osc.frequency.exponentialRampToValueAtTime(ringFreqs[i] * 0.86, snapTime + 0.22);
      g.gain.setValueAtTime(0.0001, snapTime);
      g.gain.linearRampToValueAtTime(0.28 / (i + 1), snapTime + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, snapTime + 0.24);
      osc.connect(g).connect(out);
      osc.start(snapTime);
      osc.stop(snapTime + 0.26);
    }

    // 2. Clattering chain links hitting the floor
    const linkTimes = [0.13, 0.19, 0.26, 0.34, 0.43, 0.54];
    for (let i = 0; i < linkTimes.length; i++) {
      const t = now + linkTimes[i];
      const decayGain = 0.34 * Math.pow(0.8, i);
      const linkOsc = ctx.createOscillator();
      const linkGain = ctx.createGain();
      linkOsc.type = 'triangle';
      const f = 1450 + ((i * 537) % 1350);
      linkOsc.frequency.setValueAtTime(f, t);
      linkOsc.frequency.exponentialRampToValueAtTime(f * 0.72, t + 0.085);
      linkGain.gain.setValueAtTime(0.0001, t);
      linkGain.gain.linearRampToValueAtTime(decayGain, t + 0.003);
      linkGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      linkOsc.connect(linkGain).connect(out);
      linkOsc.start(t);
      linkOsc.stop(t + 0.11);
    }
  }

  public playUnlockDoor(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // Tumbler pins clicking into alignment
    const pins = [0.02, 0.1, 0.18];
    for (let i = 0; i < pins.length; i++) {
      const t = now + pins[i];
      const pin = ctx.createOscillator();
      const g = ctx.createGain();
      pin.type = 'square';
      pin.frequency.setValueAtTime(1650 + i * 280, t);
      pin.frequency.exponentialRampToValueAtTime(920, t + 0.028);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.003);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);
      pin.connect(g).connect(out);
      pin.start(t);
      pin.stop(t + 0.04);
    }

    // Heavy iron deadbolt sliding & releasing
    const boltAt = now + 0.27;
    const bolt = ctx.createOscillator();
    const bGain = ctx.createGain();
    bolt.type = 'triangle';
    bolt.frequency.setValueAtTime(340, boltAt);
    bolt.frequency.exponentialRampToValueAtTime(95, boltAt + 0.13);
    bGain.gain.setValueAtTime(0.0001, boltAt);
    bGain.gain.linearRampToValueAtTime(0.48, boltAt + 0.008);
    bGain.gain.exponentialRampToValueAtTime(0.0001, boltAt + 0.16);
    bolt.connect(bGain).connect(out);
    bolt.start(boltAt);
    bolt.stop(boltAt + 0.18);

    // Final latch release click
    const latchAt = now + 0.4;
    if (this.whiteNoiseBuffer) {
      const latch = ctx.createBufferSource();
      latch.buffer = this.whiteNoiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(2100, latchAt);
      bp.Q.setValueAtTime(3.0, latchAt);
      const lGain = ctx.createGain();
      lGain.gain.setValueAtTime(0.0001, latchAt);
      lGain.gain.linearRampToValueAtTime(0.3, latchAt + 0.003);
      lGain.gain.exponentialRampToValueAtTime(0.0001, latchAt + 0.045);
      latch.connect(bp).connect(lGain).connect(out);
      latch.start(latchAt, Math.random() * 1.1, 0.06);
    }
  }

  public playWardrobeToggle(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // Soft wooden louver door creak
    const creak = ctx.createOscillator();
    const bp = ctx.createBiquadFilter();
    const g = ctx.createGain();
    creak.type = 'sawtooth';
    creak.frequency.setValueAtTime(310, now);
    creak.frequency.exponentialRampToValueAtTime(220, now + 0.28);
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(620, now);
    bp.Q.setValueAtTime(7.5, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.045);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    creak.connect(bp).connect(g).connect(out);
    creak.start(now);
    creak.stop(now + 0.32);

    // Muted wooden frame settle
    const thudAt = now + 0.22;
    const thud = ctx.createOscillator();
    const tGain = ctx.createGain();
    thud.type = 'sine';
    thud.frequency.setValueAtTime(140, thudAt);
    thud.frequency.exponentialRampToValueAtTime(58, thudAt + 0.06);
    tGain.gain.setValueAtTime(0.0001, thudAt);
    tGain.gain.linearRampToValueAtTime(0.18, thudAt + 0.006);
    tGain.gain.exponentialRampToValueAtTime(0.0001, thudAt + 0.075);
    thud.connect(tGain).connect(out);
    thud.start(thudAt);
    thud.stop(thudAt + 0.09);
  }

  public playSpottedSting(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // Cooldown so rapid state flips never stack painfully
    if (now - this.lastSpottedStingAt < 1.2) return;
    this.lastSpottedStingAt = now;

    // Dissonant minor-second + tritone horror string/brass cluster
    const freqs = [164.81, 174.61, 233.08, 329.63, 349.23];
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(2600, now + 0.14);
    filter.frequency.exponentialRampToValueAtTime(760, now + 1.35);
    filter.Q.setValueAtTime(1.8, now);

    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0.0001, now);
    bus.gain.linearRampToValueAtTime(0.55, now + 0.03);
    bus.gain.exponentialRampToValueAtTime(0.18, now + 0.45);
    bus.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);
    filter.connect(bus).connect(out);

    for (let i = 0; i < freqs.length; i++) {
      const osc = ctx.createOscillator();
      osc.type = i < 2 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freqs[i], now);
      osc.frequency.linearRampToValueAtTime(freqs[i] * (i % 2 === 0 ? 1.018 : 0.985), now + 1.4);
      osc.connect(filter);
      osc.start(now);
      osc.stop(now + 1.5);
    }

    // Sub-brass horror boom
    const boom = ctx.createOscillator();
    const boomGain = ctx.createGain();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(62, now);
    boom.frequency.exponentialRampToValueAtTime(30, now + 0.75);
    boomGain.gain.setValueAtTime(0.0001, now);
    boomGain.gain.linearRampToValueAtTime(0.55, now + 0.025);
    boomGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
    boom.connect(boomGain).connect(out);
    boom.start(now);
    boom.stop(now + 0.9);
  }

  public playJumpScareSlash(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // 1. Metallic blade swoosh
    if (this.whiteNoiseBuffer) {
      const swoosh = ctx.createBufferSource();
      swoosh.buffer = this.whiteNoiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(850, now);
      bp.frequency.exponentialRampToValueAtTime(4800, now + 0.075);
      bp.frequency.exponentialRampToValueAtTime(1100, now + 0.19);
      bp.Q.setValueAtTime(2.4, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.85, now + 0.045);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.21);
      swoosh.connect(bp).connect(g).connect(out);
      swoosh.start(now, Math.random() * 0.8, 0.24);
    }

    // Blade steel ring
    const blade = ctx.createOscillator();
    const bladeGain = ctx.createGain();
    blade.type = 'sawtooth';
    blade.frequency.setValueAtTime(3100, now + 0.02);
    blade.frequency.exponentialRampToValueAtTime(1380, now + 0.26);
    bladeGain.gain.setValueAtTime(0.0001, now + 0.02);
    bladeGain.gain.linearRampToValueAtTime(0.28, now + 0.04);
    bladeGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    blade.connect(bladeGain).connect(out);
    blade.start(now + 0.02);
    blade.stop(now + 0.3);

    // 2. Visceral sub-bass slam impact
    const slamAt = now + 0.06;
    const slam = ctx.createOscillator();
    const slamGain = ctx.createGain();
    slam.type = 'sine';
    slam.frequency.setValueAtTime(115, slamAt);
    slam.frequency.exponentialRampToValueAtTime(24, slamAt + 0.42);
    slamGain.gain.setValueAtTime(0.0001, slamAt);
    slamGain.gain.linearRampToValueAtTime(0.95, slamAt + 0.012);
    slamGain.gain.exponentialRampToValueAtTime(0.0001, slamAt + 0.48);
    slam.connect(slamGain).connect(out);
    slam.start(slamAt);
    slam.stop(slamAt + 0.52);

    // 3. Distorted dissonant horror screech burst
    const shaper = ctx.createWaveShaper();
    shaper.curve = this.distortionCurve;
    shaper.oversample = '2x';

    const screechFilter = ctx.createBiquadFilter();
    screechFilter.type = 'bandpass';
    screechFilter.frequency.setValueAtTime(1600, slamAt);
    screechFilter.frequency.exponentialRampToValueAtTime(620, slamAt + 0.72);
    screechFilter.Q.setValueAtTime(1.5, slamAt);

    const screechGain = ctx.createGain();
    screechGain.gain.setValueAtTime(0.0001, slamAt);
    screechGain.gain.linearRampToValueAtTime(0.62, slamAt + 0.025);
    screechGain.gain.exponentialRampToValueAtTime(0.18, slamAt + 0.36);
    screechGain.gain.exponentialRampToValueAtTime(0.0001, slamAt + 0.8);

    shaper.connect(screechFilter).connect(screechGain).connect(out);

    const screechFreqs = [495, 534, 742, 1085];
    for (let i = 0; i < screechFreqs.length; i++) {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(screechFreqs[i], slamAt);
      osc.frequency.exponentialRampToValueAtTime(
        screechFreqs[i] * (i % 2 === 0 ? 0.72 : 1.15),
        slamAt + 0.76,
      );
      osc.connect(shaper);
      osc.start(slamAt);
      osc.stop(slamAt + 0.82);
    }
  }

  public playEscapeChime(): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    // 1. Relieving open night-air breeze sweep
    if (this.pinkNoiseBuffer) {
      const breeze = ctx.createBufferSource();
      breeze.buffer = this.pinkNoiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(320, now);
      bp.frequency.exponentialRampToValueAtTime(740, now + 0.95);
      bp.frequency.exponentialRampToValueAtTime(240, now + 2.5);
      bp.Q.setValueAtTime(1.4, now);
      const bGain = ctx.createGain();
      bGain.gain.setValueAtTime(0.0001, now);
      bGain.gain.linearRampToValueAtTime(0.24, now + 0.65);
      bGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);
      breeze.connect(bp).connect(bGain).connect(out);
      breeze.start(now, 0, 2.7);
    }

    // 2. Warm resolving D-major open chime chord
    const notes = [
      { hz: 146.83, delay: 0.0, gain: 0.24 }, // D3
      { hz: 220.0, delay: 0.08, gain: 0.22 }, // A3
      { hz: 369.99, delay: 0.16, gain: 0.2 }, // F#4
      { hz: 440.0, delay: 0.24, gain: 0.18 }, // A4
      { hz: 587.33, delay: 0.34, gain: 0.16 }, // D5
    ];
    for (const note of notes) {
      const t = now + note.delay;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();

      osc.type = 'sine';
      overtone.type = 'triangle';
      osc.frequency.setValueAtTime(note.hz, t);
      overtone.frequency.setValueAtTime(note.hz * 2, t);

      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2200, t);
      lp.frequency.exponentialRampToValueAtTime(680, t + 2.5);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(note.gain, t + 0.12);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.7);

      const overGain = ctx.createGain();
      overGain.gain.setValueAtTime(0.18, t);

      osc.connect(lp);
      overtone.connect(overGain).connect(lp);
      lp.connect(g).connect(out);

      osc.start(t);
      overtone.start(t);
      osc.stop(t + 2.8);
      overtone.stop(t + 2.8);
    }
  }

  public playGlassCrunch(): void {
    if (!this.canPlaySfx() || !this.ctx || !this.sfxBus) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const out = this.sfxBus;
    for (let i = 0; i < 5; i++) {
      const t = now + i * 0.032;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(2400 + i * 520 + (i % 2) * 700, t);
      osc.frequency.exponentialRampToValueAtTime(900, t + 0.08);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.16, t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + 0.1);
    }
  }

  public playAlarmRing(): void {
    if (!this.canPlaySfx() || !this.ctx || !this.sfxBus) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const out = this.sfxBus;
    for (let i = 0; i < 6; i++) {
      const t = now + i * 0.065;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(i % 2 === 0 ? 1860 : 2120, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.13, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + 0.06);
    }
  }

  public playWellWinch(): void {
    if (!this.canPlaySfx() || !this.ctx || !this.sfxBus) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const out = this.sfxBus;
    for (let i = 0; i < 5; i++) {
      const t = now + i * 0.14;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(165 + i * 18, t);
      osc.frequency.linearRampToValueAtTime(125 + i * 12, t + 0.1);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.12, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
      osc.connect(g).connect(out);
      osc.start(t);
      osc.stop(t + 0.12);
    }
  }

  public playSafeOpen(): void {
    if (!this.canPlaySfx() || !this.ctx || !this.sfxBus) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const out = this.sfxBus;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(52, now + 0.36);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.26, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.4);
  }

  public playPlankPlace(): void {
    if (!this.canPlaySfx() || !this.ctx || !this.sfxBus) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const out = this.sfxBus;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(58, now + 0.24);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.32, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    osc.connect(g).connect(out);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  public dispose(): void {
    if (this.disposed) return;
    this.disposed = true;

    for (const node of this.ambientStoppables) {
      try {
        node.stop();
        node.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    }
    this.ambientStoppables = [];

    for (const node of this.lobbyExtraNodes) {
      try {
        node.disconnect();
      } catch {
        // Ignore already-disconnected nodes
      }
    }
    this.lobbyExtraNodes = [];

    for (const bus of [
      this.sfxBus,
      this.ambientGain,
      this.lobbyMusicGain,
      this.lobbyEchoInput,
      this.compressor,
      this.masterGain,
    ]) {
      if (bus) {
        try {
          bus.disconnect();
        } catch {
          // Ignore already-disconnected nodes
        }
      }
    }

    if (this.ctx) {
      const ctx = this.ctx;
      this.ctx = null;
      try {
        void ctx.close().catch(() => {
          // Ignore close errors
        });
      } catch {
        // Ignore
      }
    }

    this.masterGain = null;
    this.compressor = null;
    this.sfxBus = null;
    this.ambientGain = null;
    this.lobbyMusicGain = null;
    this.lobbyEchoInput = null;
    this.windFilter = null;
    this.droneFilter = null;
    this.tensionOscGain = null;
    this.lobbyMusicActive = false;
  }

  private isRunning(): boolean {
    return !this.disposed && this.ctx !== null && this.ctx.state === 'running';
  }

  private canPlaySfx(): boolean {
    return this.isRunning() && !this.muted && this.sfxBus !== null;
  }

  private initContext(): void {
    const Ctor = getAudioContextCtor();
    if (!Ctor) {
      this.audioUnavailable = true;
      return;
    }

    try {
      const ctx = new Ctor();
      this.ctx = ctx;

      // Master bus with soft dynamics limiter to prevent clipping during loud moments
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-12, ctx.currentTime);
      compressor.knee.setValueAtTime(16, ctx.currentTime);
      compressor.ratio.setValueAtTime(6, ctx.currentTime);
      compressor.attack.setValueAtTime(0.005, ctx.currentTime);
      compressor.release.setValueAtTime(0.16, ctx.currentTime);

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(this.muted ? 0 : 0.9, ctx.currentTime);

      const sfxBus = ctx.createGain();
      sfxBus.gain.setValueAtTime(0.95, ctx.currentTime);

      const ambientGain = ctx.createGain();
      ambientGain.gain.setValueAtTime(0.24, ctx.currentTime);

      const lobbyMusicGain = ctx.createGain();
      lobbyMusicGain.gain.setValueAtTime(0.0001, ctx.currentTime);

      sfxBus.connect(compressor);
      ambientGain.connect(compressor);
      lobbyMusicGain.connect(compressor);
      compressor.connect(masterGain);
      masterGain.connect(ctx.destination);

      this.compressor = compressor;
      this.masterGain = masterGain;
      this.sfxBus = sfxBus;
      this.ambientGain = ambientGain;
      this.lobbyMusicGain = lobbyMusicGain;

      this.buildNoiseBuffers(ctx);
      this.distortionCurve = createDistortionCurve(45);
      this.startAmbientSoundscape(ctx, ambientGain);
      this.startLobbyHorrorScore(ctx, lobbyMusicGain);
    } catch {
      this.audioUnavailable = true;
      this.ctx = null;
    }
  }

  private buildNoiseBuffers(ctx: AudioContext): void {
    const sr = ctx.sampleRate;

    // White noise (2s)
    const whiteLen = Math.floor(sr * 2);
    const white = ctx.createBuffer(1, whiteLen, sr);
    const wData = white.getChannelData(0);
    for (let i = 0; i < whiteLen; i++) {
      wData[i] = Math.random() * 2 - 1;
    }
    this.whiteNoiseBuffer = white;

    // Pink noise (4s, Paul Kellet filter)
    const pinkLen = Math.floor(sr * 4);
    const pink = ctx.createBuffer(1, pinkLen, sr);
    const pData = pink.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < pinkLen; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.969 * b2 + w * 0.153852;
      b3 = 0.8665 * b3 + w * 0.3104856;
      b4 = 0.55 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.016898;
      pData[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
      b6 = w * 0.115926;
    }
    this.pinkNoiseBuffer = pink;

    // Brown noise (4s)
    const brownLen = Math.floor(sr * 4);
    const brown = ctx.createBuffer(1, brownLen, sr);
    const brData = brown.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < brownLen; i++) {
      const w = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * w) / 1.02;
      brData[i] = clamp(lastOut * 3.4, -1, 1);
    }
    this.brownNoiseBuffer = brown;
  }

  private startAmbientSoundscape(ctx: AudioContext, dest: GainNode): void {
    const now = ctx.currentTime;

    // 1. Eerie wind drafts: LFO-modulated bandpass pink noise
    if (this.pinkNoiseBuffer) {
      const windSrc = ctx.createBufferSource();
      windSrc.buffer = this.pinkNoiseBuffer;
      windSrc.loop = true;

      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.setValueAtTime(220, now);
      windFilter.Q.setValueAtTime(2.4, now);

      const windLfo = ctx.createOscillator();
      const windLfoGain = ctx.createGain();
      windLfo.type = 'sine';
      windLfo.frequency.setValueAtTime(0.11, now);
      windLfoGain.gain.setValueAtTime(95, now);
      windLfo.connect(windLfoGain).connect(windFilter.frequency);

      const windGain = ctx.createGain();
      windGain.gain.setValueAtTime(0.16, now);

      windSrc.connect(windFilter).connect(windGain).connect(dest);
      windSrc.start(now);
      windLfo.start(now);

      this.windFilter = windFilter;
      this.ambientStoppables.push(windSrc, windLfo);
    }

    // 2. Deep old-house brown rumble
    if (this.brownNoiseBuffer) {
      const rumbleSrc = ctx.createBufferSource();
      rumbleSrc.buffer = this.brownNoiseBuffer;
      rumbleSrc.loop = true;

      const rumbleLp = ctx.createBiquadFilter();
      rumbleLp.type = 'lowpass';
      rumbleLp.frequency.setValueAtTime(95, now);

      const rumbleGain = ctx.createGain();
      rumbleGain.gain.setValueAtTime(0.14, now);

      rumbleSrc.connect(rumbleLp).connect(rumbleGain).connect(dest);
      rumbleSrc.start(now);
      this.ambientStoppables.push(rumbleSrc);
    }

    // 3. Dark 48Hz / 72Hz harmonic drone + subtle proximity tension overtone
    const droneFilter = ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.setValueAtTime(150, now);
    droneFilter.Q.setValueAtTime(1.1, now);

    const droneMix = ctx.createGain();
    droneMix.gain.setValueAtTime(0.085, now);
    droneFilter.connect(droneMix).connect(dest);

    const osc48 = ctx.createOscillator();
    osc48.type = 'sine';
    osc48.frequency.setValueAtTime(48, now);

    const osc72 = ctx.createOscillator();
    osc72.type = 'triangle';
    osc72.frequency.setValueAtTime(71.6, now);

    const osc72Gain = ctx.createGain();
    osc72Gain.gain.setValueAtTime(0.45, now);

    const tensionOsc = ctx.createOscillator();
    tensionOsc.type = 'sawtooth';
    tensionOsc.frequency.setValueAtTime(51.2, now);
    const tensionOscGain = ctx.createGain();
    tensionOscGain.gain.setValueAtTime(0.0001, now);

    osc48.connect(droneFilter);
    osc72.connect(osc72Gain).connect(droneFilter);
    tensionOsc.connect(tensionOscGain).connect(droneFilter);

    osc48.start(now);
    osc72.start(now);
    tensionOsc.start(now);

    this.droneFilter = droneFilter;
    this.tensionOscGain = tensionOscGain;
    this.ambientStoppables.push(osc48, osc72, tensionOsc);
  }

  private startLobbyHorrorScore(ctx: AudioContext, dest: GainNode): void {
    const now = ctx.currentTime;

    // 1. Haunted Hallway Stereo Echo Bus (dark cross-fed dual delay)
    const echoIn = ctx.createGain();
    echoIn.gain.setValueAtTime(0.82, now);

    const delayL = ctx.createDelay(1.2);
    delayL.delayTime.setValueAtTime(0.37, now);
    const delayR = ctx.createDelay(1.2);
    delayR.delayTime.setValueAtTime(0.53, now);

    const lpL = ctx.createBiquadFilter();
    lpL.type = 'lowpass';
    lpL.frequency.setValueAtTime(1180, now);
    const lpR = ctx.createBiquadFilter();
    lpR.type = 'lowpass';
    lpR.frequency.setValueAtTime(980, now);

    const fbL = ctx.createGain();
    fbL.gain.setValueAtTime(0.42, now);
    const fbR = ctx.createGain();
    fbR.gain.setValueAtTime(0.4, now);

    const crossLR = ctx.createGain();
    crossLR.gain.setValueAtTime(0.24, now);
    const crossRL = ctx.createGain();
    crossRL.gain.setValueAtTime(0.22, now);

    const wetL = ctx.createGain();
    wetL.gain.setValueAtTime(0.52, now);
    const wetR = ctx.createGain();
    wetR.gain.setValueAtTime(0.52, now);

    echoIn.connect(delayL);
    echoIn.connect(delayR);

    delayL.connect(lpL);
    delayR.connect(lpR);

    lpL.connect(fbL).connect(delayL);
    lpR.connect(fbR).connect(delayR);
    lpL.connect(crossLR).connect(delayR);
    lpR.connect(crossRL).connect(delayL);

    if (typeof ctx.createStereoPanner === 'function') {
      const panL = ctx.createStereoPanner();
      panL.pan.setValueAtTime(-0.48, now);
      const panR = ctx.createStereoPanner();
      panR.pan.setValueAtTime(0.48, now);
      lpL.connect(wetL).connect(panL).connect(dest);
      lpR.connect(wetR).connect(panR).connect(dest);
      this.lobbyExtraNodes.push(panL, panR);
    } else {
      lpL.connect(wetL).connect(dest);
      lpR.connect(wetR).connect(dest);
    }

    this.lobbyEchoInput = echoIn;
    this.lobbyExtraNodes.push(delayL, delayR, lpL, lpR, fbL, fbR, crossLR, crossRL, wetL, wetR);

    // 2. Deep Haunted Organ / Bowed Cello Choir Pad in D minor / Phrygian
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(260, now);
    padFilter.Q.setValueAtTime(1.5, now);

    const padFilterLfo = ctx.createOscillator();
    const padFilterLfoGain = ctx.createGain();
    padFilterLfo.type = 'sine';
    padFilterLfo.frequency.setValueAtTime(0.068, now);
    padFilterLfoGain.gain.setValueAtTime(120, now);
    padFilterLfo.connect(padFilterLfoGain).connect(padFilter.frequency);

    const padMix = ctx.createGain();
    padMix.gain.setValueAtTime(0.32, now);
    padFilter.connect(padMix).connect(dest);

    const oscD2 = ctx.createOscillator();
    oscD2.type = 'sawtooth';
    oscD2.frequency.setValueAtTime(73.42, now); // D2
    const gD2 = ctx.createGain();
    gD2.gain.setValueAtTime(0.24, now);

    const oscD2Detune = ctx.createOscillator();
    oscD2Detune.type = 'sawtooth';
    oscD2Detune.frequency.setValueAtTime(73.96, now); // slow ominous beat
    const gD2Detune = ctx.createGain();
    gD2Detune.gain.setValueAtTime(0.18, now);

    const oscA2 = ctx.createOscillator();
    oscA2.type = 'triangle';
    oscA2.frequency.setValueAtTime(110.0, now); // A2
    const gA2 = ctx.createGain();
    gA2.gain.setValueAtTime(0.16, now);

    // Ghostly Phrygian minor-second tension swell (Eb3 slowly breathing in & out)
    const oscGhost = ctx.createOscillator();
    oscGhost.type = 'sine';
    oscGhost.frequency.setValueAtTime(155.56, now); // Eb3
    const ghostPitchLfo = ctx.createOscillator();
    const ghostPitchDepth = ctx.createGain();
    ghostPitchLfo.type = 'sine';
    ghostPitchLfo.frequency.setValueAtTime(0.043, now);
    ghostPitchDepth.gain.setValueAtTime(2.4, now);
    ghostPitchLfo.connect(ghostPitchDepth).connect(oscGhost.frequency);

    const gGhost = ctx.createGain();
    gGhost.gain.setValueAtTime(0.07, now);
    const ghostAmpLfo = ctx.createOscillator();
    const ghostAmpDepth = ctx.createGain();
    ghostAmpLfo.type = 'sine';
    ghostAmpLfo.frequency.setValueAtTime(0.055, now);
    ghostAmpDepth.gain.setValueAtTime(0.055, now);
    ghostAmpLfo.connect(ghostAmpDepth).connect(gGhost.gain);

    oscD2.connect(gD2).connect(padFilter);
    oscD2Detune.connect(gD2Detune).connect(padFilter);
    oscA2.connect(gA2).connect(padFilter);
    oscGhost.connect(gGhost).connect(padFilter);

    padFilterLfo.start(now);
    oscD2.start(now);
    oscD2Detune.start(now);
    oscA2.start(now);
    oscGhost.start(now);
    ghostPitchLfo.start(now);
    ghostAmpLfo.start(now);

    this.ambientStoppables.push(
      padFilterLfo,
      oscD2,
      oscD2Detune,
      oscA2,
      oscGhost,
      ghostPitchLfo,
      ghostAmpLfo,
    );
    this.lobbyExtraNodes.push(
      padFilter,
      padFilterLfoGain,
      padMix,
      gD2,
      gD2Detune,
      gA2,
      gGhost,
      ghostPitchDepth,
      ghostAmpDepth,
    );
  }

  private midiToHz(midi: number): number {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  private triggerNextLobbyNote(): void {
    if (!this.isRunning() || !this.lobbyMusicGain || !this.lobbyEchoInput || this.muted) return;

    // Haunting D harmonic minor / Phrygian antique music-box lullaby cycle
    const score: ReadonlyArray<{
      midi: number | null;
      dur: number;
      bassMidi?: number;
      vel?: number;
    }> = [
      // Phrase 1: Lonely manor music box
      { midi: 74, dur: 1.05, bassMidi: 38, vel: 0.9 }, // D5 + D2
      { midi: 77, dur: 0.85, vel: 0.78 }, // F5
      { midi: 76, dur: 1.25, vel: 0.82 }, // E5
      { midi: 70, dur: 1.48, bassMidi: 34, vel: 0.88 }, // Bb4 + Bb1
      { midi: 69, dur: 0.92, vel: 0.74 }, // A4
      { midi: 68, dur: 1.15, vel: 0.76 }, // G#4 (eerily dissonant)
      { midi: 69, dur: 1.85, bassMidi: 33, vel: 0.86 }, // A4 + A1
      { midi: null, dur: 0.95 },
      // Phrase 2: Descending antique piano echo
      { midi: 77, dur: 0.95, bassMidi: 38, vel: 0.85 }, // F5 + D2
      { midi: 76, dur: 0.85, vel: 0.75 }, // E5
      { midi: 73, dur: 1.18, vel: 0.8 }, // C#5
      { midi: 74, dur: 1.38, vel: 0.86 }, // D5
      { midi: 70, dur: 0.95, bassMidi: 43, vel: 0.78 }, // Bb4 + G2
      { midi: 69, dur: 1.05, vel: 0.74 }, // A4
      { midi: 65, dur: 1.32, vel: 0.72 }, // F4
      { midi: 64, dur: 1.72, bassMidi: 33, vel: 0.8 }, // E4 + A1
      { midi: null, dur: 1.15 },
      // Phrase 3: High attic music-box whisper
      { midi: 81, dur: 0.92, vel: 0.65 }, // A5
      { midi: 82, dur: 0.82, vel: 0.68 }, // Bb5
      { midi: 81, dur: 1.12, vel: 0.62 }, // A5
      { midi: 77, dur: 1.35, bassMidi: 38, vel: 0.8 }, // F5 + D2
      { midi: 76, dur: 1.08, vel: 0.76 }, // E5
      { midi: 74, dur: 2.15, bassMidi: 38, vel: 0.9 }, // D5 + D2
      { midi: null, dur: 1.35 },
    ];

    const step = score[this.lobbyNoteIndex % score.length];
    this.lobbyNoteIndex = (this.lobbyNoteIndex + 1) % score.length;
    // Slight organic rubato so it feels played by an unsteady phantom hand
    this.lobbyNoteTimer = step.dur * (0.95 + Math.random() * 0.12);

    const ctx = this.ctx!;
    const now = ctx.currentTime;
    const dryOut = this.lobbyMusicGain;
    const wetOut = this.lobbyEchoInput;

    if (step.midi !== null) {
      const baseHz = this.midiToHz(step.midi);
      // Subtle warped antique detune (-8..+6 cents) + gentle downward drift
      const detuneCents = -8 + Math.random() * 14;
      const hz = baseHz * Math.pow(2, detuneCents / 1200);
      const vel = (step.vel ?? 0.8) * 0.22;
      const decay = Math.min(2.6, step.dur * 1.65);

      const mainOsc = ctx.createOscillator();
      mainOsc.type = 'triangle';
      mainOsc.frequency.setValueAtTime(hz, now);
      mainOsc.frequency.exponentialRampToValueAtTime(hz * 0.9965, now + decay);

      // Metallic music-box tine overtone
      const tineOsc = ctx.createOscillator();
      tineOsc.type = 'sine';
      tineOsc.frequency.setValueAtTime(hz * 2.004, now);
      const tineGain = ctx.createGain();
      tineGain.gain.setValueAtTime(0.0001, now);
      tineGain.gain.linearRampToValueAtTime(vel * 0.34, now + 0.009);
      tineGain.gain.exponentialRampToValueAtTime(0.0001, now + decay * 0.45);

      const shimmerOsc = ctx.createOscillator();
      shimmerOsc.type = 'sine';
      shimmerOsc.frequency.setValueAtTime(hz * 3.012, now);
      const shimmerGain = ctx.createGain();
      shimmerGain.gain.setValueAtTime(0.0001, now);
      shimmerGain.gain.linearRampToValueAtTime(vel * 0.11, now + 0.007);
      shimmerGain.gain.exponentialRampToValueAtTime(0.0001, now + decay * 0.26);

      const noteLp = ctx.createBiquadFilter();
      noteLp.type = 'lowpass';
      noteLp.frequency.setValueAtTime(2500, now);
      noteLp.frequency.exponentialRampToValueAtTime(760, now + decay);

      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(vel, now + 0.014);
      env.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      const drySend = ctx.createGain();
      drySend.gain.setValueAtTime(0.55, now);

      mainOsc.connect(noteLp);
      tineOsc.connect(tineGain).connect(noteLp);
      shimmerOsc.connect(shimmerGain).connect(noteLp);
      noteLp.connect(env);
      env.connect(drySend).connect(dryOut);
      env.connect(wetOut);

      mainOsc.start(now);
      tineOsc.start(now);
      shimmerOsc.start(now);
      mainOsc.stop(now + decay + 0.05);
      tineOsc.stop(now + decay * 0.5 + 0.04);
      shimmerOsc.stop(now + decay * 0.3 + 0.04);
    }

    if (step.bassMidi !== undefined) {
      const bassHz = this.midiToHz(step.bassMidi);
      const bassOsc = ctx.createOscillator();
      const bassHarm = ctx.createOscillator();
      bassOsc.type = 'sine';
      bassHarm.type = 'triangle';
      bassOsc.frequency.setValueAtTime(bassHz, now);
      bassHarm.frequency.setValueAtTime(bassHz * 2.0, now);

      const bassLp = ctx.createBiquadFilter();
      bassLp.type = 'lowpass';
      bassLp.frequency.setValueAtTime(340, now);
      bassLp.frequency.exponentialRampToValueAtTime(125, now + 2.7);

      const harmGain = ctx.createGain();
      harmGain.gain.setValueAtTime(0.28, now);

      const bassEnv = ctx.createGain();
      bassEnv.gain.setValueAtTime(0.0001, now);
      bassEnv.gain.linearRampToValueAtTime(0.26, now + 0.09);
      bassEnv.gain.exponentialRampToValueAtTime(0.0001, now + 2.9);

      bassOsc.connect(bassLp);
      bassHarm.connect(harmGain).connect(bassLp);
      bassLp.connect(bassEnv).connect(dryOut);
      bassEnv.connect(wetOut);

      bassOsc.start(now);
      bassHarm.start(now);
      bassOsc.stop(now + 2.95);
      bassHarm.stop(now + 2.95);
    }
  }

  private triggerNextLobbyAccent(): void {
    if (!this.isRunning() || !this.lobbyMusicGain || !this.lobbyEchoInput || this.muted) return;
    const ctx = this.ctx!;
    const now = ctx.currentTime;
    const kind = this.lobbyAccentIndex % 3;
    this.lobbyAccentIndex += 1;

    if (kind === 0) {
      // Distant grandfather clock pendulum double-tick echoing down the hall
      const ticks = [
        { offset: 0, hz: 680 },
        { offset: 0.92, hz: 560 },
      ];
      for (const tk of ticks) {
        const t = now + tk.offset;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(tk.hz, t);
        osc.frequency.exponentialRampToValueAtTime(tk.hz * 0.48, t + 0.045);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.095, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.065);
        osc.connect(g).connect(this.lobbyEchoInput);
        osc.start(t);
        osc.stop(t + 0.08);
      }
    } else if (kind === 1) {
      // Ghostly bowed-glass minor-second harmonic swell (D5 + Eb5)
      const freqs = [587.33, 622.25];
      for (const f of freqs) {
        const osc = ctx.createOscillator();
        const bp = ctx.createBiquadFilter();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now);
        osc.frequency.linearRampToValueAtTime(f * 1.007, now + 2.8);
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(f, now);
        bp.Q.setValueAtTime(4.0, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.048, now + 1.35);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 3.1);
        osc.connect(bp).connect(g).connect(this.lobbyEchoInput);
        osc.start(now);
        osc.stop(now + 3.18);
      }
    } else if (this.pinkNoiseBuffer) {
      // Faint distant old-manor timber creak
      const src = ctx.createBufferSource();
      src.buffer = this.pinkNoiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(360, now);
      bp.frequency.exponentialRampToValueAtTime(190, now + 0.95);
      bp.Q.setValueAtTime(9.5, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.08, now + 0.22);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 1.0);
      src.connect(bp).connect(g).connect(this.lobbyEchoInput);
      src.start(now, Math.random() * 1.8, 1.05);
    }
  }

  private playHeartbeatPulse(volume: number, dubDelay: number): void {
    if (!this.canPlaySfx()) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(145, now);
    lp.Q.setValueAtTime(1.2, now);
    lp.connect(out);

    const beats = [
      { offset: 0, startHz: 78, endHz: 34, gain: volume, dur: 0.12 },
      { offset: dubDelay, startHz: 64, endHz: 30, gain: volume * 0.68, dur: 0.1 },
    ];

    for (const b of beats) {
      const t = now + b.offset;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(b.startHz, t);
      osc.frequency.exponentialRampToValueAtTime(b.endHz, t + b.dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(b.gain, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + b.dur + 0.02);
      osc.connect(g).connect(lp);
      osc.start(t);
      osc.stop(t + b.dur + 0.04);

      if (this.brownNoiseBuffer) {
        const thump = ctx.createBufferSource();
        thump.buffer = this.brownNoiseBuffer;
        const tGain = ctx.createGain();
        tGain.gain.setValueAtTime(0.0001, t);
        tGain.gain.linearRampToValueAtTime(b.gain * 0.45, t + 0.012);
        tGain.gain.exponentialRampToValueAtTime(0.0001, t + b.dur);
        thump.connect(tGain).connect(lp);
        thump.start(t, Math.random() * 2.5, b.dur + 0.02);
      }
    }
  }

  private playBreathCycle(volume: number, fatigue: number): void {
    if (!this.canPlaySfx() || !this.pinkNoiseBuffer) return;
    const ctx = this.ctx!;
    const out = this.sfxBus!;
    const now = ctx.currentTime;

    const inhaleDur = lerp(0.32, 0.22, fatigue);
    const exhaleDelay = inhaleDur + 0.05;
    const exhaleDur = lerp(0.42, 0.28, fatigue);

    // Soft filtered inhale
    const inhale = ctx.createBufferSource();
    inhale.buffer = this.pinkNoiseBuffer;
    const inBp = ctx.createBiquadFilter();
    inBp.type = 'bandpass';
    inBp.frequency.setValueAtTime(920, now);
    inBp.frequency.linearRampToValueAtTime(1260, now + inhaleDur);
    inBp.Q.setValueAtTime(2.8, now);
    const inGain = ctx.createGain();
    inGain.gain.setValueAtTime(0.0001, now);
    inGain.gain.linearRampToValueAtTime(volume * 0.72, now + inhaleDur * 0.45);
    inGain.gain.exponentialRampToValueAtTime(0.0001, now + inhaleDur);
    inhale.connect(inBp).connect(inGain).connect(out);
    inhale.start(now, Math.random() * 2.4, inhaleDur + 0.02);

    // Warmer filtered exhale
    const exAt = now + exhaleDelay;
    const exhale = ctx.createBufferSource();
    exhale.buffer = this.pinkNoiseBuffer;
    const exBp = ctx.createBiquadFilter();
    exBp.type = 'bandpass';
    exBp.frequency.setValueAtTime(760, exAt);
    exBp.frequency.exponentialRampToValueAtTime(430, exAt + exhaleDur);
    exBp.Q.setValueAtTime(2.2, exAt);
    const exGain = ctx.createGain();
    exGain.gain.setValueAtTime(0.0001, exAt);
    exGain.gain.linearRampToValueAtTime(volume, exAt + exhaleDur * 0.28);
    exGain.gain.exponentialRampToValueAtTime(0.0001, exAt + exhaleDur);
    exhale.connect(exBp).connect(exGain).connect(out);
    exhale.start(exAt, Math.random() * 2.4, exhaleDur + 0.02);
  }
}

export function createHorrorAudio(): HorrorAudioEngine {
  return new HorrorAudio();
}
