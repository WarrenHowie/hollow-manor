import { clamp, lerp } from '../core/math.ts';
import type { FloorNumber, Vec3Like } from '../core/types.ts';
import type {
  RtcSignalPayload,
  VoiceMode,
  VoiceStateSnapshot,
} from './protocol.ts';

const ICE_SERVERS: RTCIceServer[] = [
  { urls: 'stun:stun.l.google.com:19302' },
  { urls: 'stun:stun1.l.google.com:19302' },
];

export interface SpatialVoiceCallbacks {
  sendSignal: (signal: RtcSignalPayload) => void;
  getAudioContext: () => AudioContext | null;
  onShoutDetected?: (level: number) => void;
  onToast?: (message: string, tone?: 'info' | 'warn' | 'danger' | 'success') => void;
}

/**
 * WebRTC + Web Audio 3D Proximity Spatial Voice Chat engine.
 * - Routes remote peer MediaStream through Web Audio BiquadFilter (floor occlusion)
 *   + 3D PannerNode (HRTF/equalpower distance & azimuth) with one-tap Walkie-Talkie mode toggle.
 * - Never routes local microphone to speakers (zero self-echo).
 * - Measures smoothed local mic RMS level for HUD feedback and optional "Scream Attracts Stalker".
 */
export class SpatialVoiceChat {
  private readonly callbacks: SpatialVoiceCallbacks;

  private pc: RTCPeerConnection | null = null;
  private isPolite = true;
  private makingOffer = false;
  private ignoreOffer = false;
  private peerPresent = false;
  private pendingIceCandidates: RTCIceCandidateInit[] = [];

  // Local mic capture & analyser
  private localStream: MediaStream | null = null;
  private localSource: MediaStreamAudioSourceNode | null = null;
  private localAnalyser: AnalyserNode | null = null;
  private localTimeDomain: Uint8Array<ArrayBuffer> | null = null;
  private localAudioSender: RTCRtpSender | null = null;

  // Remote audio spatial pipeline
  private remoteStream: MediaStream | null = null;
  private hiddenAudioEl: HTMLAudioElement | null = null;
  private remoteSource: MediaStreamAudioSourceNode | null = null;
  private remoteFilter: BiquadFilterNode | null = null;
  private remotePanner: PannerNode | null = null;
  private remoteGain: GainNode | null = null;
  private remoteAnalyser: AnalyserNode | null = null;
  private remoteTimeDomain: Uint8Array<ArrayBuffer> | null = null;
  private remoteSpatialBuilt = false;

  // State
  private micEnabled = false;
  private micMuted = false;
  private voiceMode: VoiceMode = 'spatial';
  private voiceAttractsStalker = true;
  private localLevel = 0;
  private remoteLevel = 0;
  private peerConnected = false;
  private remoteHasAudio = false;
  private lastError: string | null = null;
  private shoutSustainTimer = 0;
  private shoutCooldown = 0;
  private disposed = false;

  constructor(callbacks: SpatialVoiceCallbacks) {
    this.callbacks = callbacks;
  }

  public isSupported(): boolean {
    return (
      typeof window !== 'undefined' &&
      typeof RTCPeerConnection !== 'undefined' &&
      typeof navigator !== 'undefined' &&
      Boolean(navigator.mediaDevices?.getUserMedia)
    );
  }

  public setVoiceAttractsStalker(enabled: boolean): void {
    this.voiceAttractsStalker = enabled;
  }

  public setVoiceMode(mode: VoiceMode): void {
    this.voiceMode = mode;
  }

  public toggleVoiceMode(): VoiceMode {
    this.voiceMode = this.voiceMode === 'spatial' ? 'radio' : 'spatial';
    return this.voiceMode;
  }

  public getSnapshot(): VoiceStateSnapshot {
    return {
      supported: this.isSupported(),
      micEnabled: this.micEnabled,
      micMuted: this.micMuted,
      voiceMode: this.voiceMode,
      voiceAttractsStalker: this.voiceAttractsStalker,
      localLevel: this.localLevel,
      remoteLevel: this.remoteLevel,
      peerConnected: this.peerConnected,
      remoteHasAudio: this.remoteHasAudio,
      error: this.lastError,
    };
  }

  /**
   * Call when a second peer is present in the same co-op room.
   * Host acts as impolite offerer, guest acts as polite answerer (perfect negotiation).
   */
  public startPeerSession(role: 'host' | 'guest'): void {
    if (this.disposed || !this.isSupported()) return;
    this.isPolite = role === 'guest';
    this.peerPresent = true;
    this.ensurePeerConnection();

    // Ensure transceiver exists so even receive-only peer can receive teammate's mic immediately
    if (this.pc && !this.localAudioSender) {
      const hasAudioTransceiver = this.pc
        .getTransceivers()
        .some((tr) => tr.receiver.track?.kind === 'audio' || tr.sender.track?.kind === 'audio');
      if (!hasAudioTransceiver) {
        try {
          this.pc.addTransceiver('audio', { direction: 'sendrecv' });
        } catch {
          // Fallback silently
        }
      }
    }

    if (this.localStream && this.pc) {
      this.attachLocalTracksToPeer();
    }

    if (role === 'host') {
      void this.negotiateOffer();
    } else {
      this.callbacks.sendSignal({ signalType: 'voice_hello' });
    }
  }

  public endPeerSession(): void {
    this.peerPresent = false;
    this.peerConnected = false;
    this.remoteHasAudio = false;
    this.remoteLevel = 0;
    this.pendingIceCandidates = [];
    this.teardownRemoteAudio();

    if (this.pc) {
      try {
        this.pc.onicecandidate = null;
        this.pc.ontrack = null;
        this.pc.onconnectionstatechange = null;
        this.pc.onnegotiationneeded = null;
        this.pc.close();
      } catch {
        // Ignore
      }
      this.pc = null;
      this.localAudioSender = null;
    }
  }

  public async enableMic(): Promise<boolean> {
    if (this.disposed) return false;
    if (!this.isSupported()) {
      this.lastError = '当前浏览器不支持麦克风语音（需 HTTPS 环境）';
      this.callbacks.onToast?.(this.lastError, 'warn');
      return false;
    }

    if (this.localStream && this.micEnabled) {
      this.setMicMuted(false);
      return true;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      });

      if (this.disposed) {
        for (const t of stream.getTracks()) t.stop();
        return false;
      }

      this.localStream = stream;
      this.micEnabled = true;
      this.micMuted = false;
      this.lastError = null;
      this.setupLocalAnalyser();

      if (this.peerPresent) {
        this.ensurePeerConnection();
        this.attachLocalTracksToPeer();
        void this.negotiateOffer();
      }

      this.callbacks.onToast?.('麦克风已开启（按 V 静音，按 B 切换 3D近距/对讲）', 'success');
      return true;
    } catch (err) {
      const name = err instanceof DOMException ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        this.lastError = '麦克风权限被拒绝，可在浏览器地址栏重新允许';
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        this.lastError = '未检测到可用麦克风设备';
      } else {
        this.lastError = '无法开启麦克风，请检查系统音频权限';
      }
      this.callbacks.onToast?.(this.lastError, 'warn');
      return false;
    }
  }

  public disableMic(): void {
    if (this.localStream) {
      for (const track of this.localStream.getTracks()) {
        try {
          track.stop();
        } catch {
          // Ignore
        }
      }
      this.localStream = null;
    }
    if (this.localAudioSender && this.pc) {
      try {
        void this.localAudioSender.replaceTrack(null);
      } catch {
        // Ignore
      }
    }
    if (this.localSource) {
      try {
        this.localSource.disconnect();
      } catch {
        // Ignore
      }
      this.localSource = null;
    }
    this.localAnalyser = null;
    this.localTimeDomain = null;
    this.micEnabled = false;
    this.micMuted = false;
    this.localLevel = 0;
  }

  public setMicMuted(muted: boolean): void {
    this.micMuted = muted;
    if (this.localStream) {
      for (const track of this.localStream.getAudioTracks()) {
        track.enabled = !muted;
      }
    }
    if (muted) {
      this.localLevel = 0;
      this.shoutSustainTimer = 0;
    }
  }

  public async toggleMic(): Promise<void> {
    if (!this.micEnabled) {
      await this.enableMic();
      return;
    }
    this.setMicMuted(!this.micMuted);
    this.callbacks.onToast?.(this.micMuted ? '麦克风已静音' : '麦克风已取消静音', 'info');
  }

  public async handleSignal(signal: RtcSignalPayload): Promise<void> {
    if (this.disposed || !this.isSupported()) return;

    if (signal.signalType === 'voice_hello') {
      if (this.peerPresent && !this.isPolite) {
        this.ensurePeerConnection();
        void this.negotiateOffer();
      }
      return;
    }

    this.ensurePeerConnection();
    const pc = this.pc;
    if (!pc) return;

    try {
      if (signal.signalType === 'offer' || signal.signalType === 'answer') {
        const desc = signal.sdp;
        const offerCollision =
          desc.type === 'offer' && (this.makingOffer || pc.signalingState !== 'stable');
        this.ignoreOffer = !this.isPolite && offerCollision;
        if (this.ignoreOffer) {
          return;
        }

        await pc.setRemoteDescription(desc);
        await this.flushPendingIce();

        if (desc.type === 'offer') {
          if (this.localStream) {
            this.attachLocalTracksToPeer();
          }
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          if (pc.localDescription) {
            this.callbacks.sendSignal({
              signalType: 'answer',
              sdp: pc.localDescription.toJSON(),
            });
          }
        }
      } else if (signal.signalType === 'ice') {
        if (!pc.remoteDescription) {
          this.pendingIceCandidates.push(signal.candidate);
        } else {
          try {
            await pc.addIceCandidate(signal.candidate);
          } catch {
            if (!this.ignoreOffer) {
              // Non-fatal candidate race
            }
          }
        }
      }
    } catch {
      // Recover gracefully from transient WebRTC glare
    }
  }

  /**
   * Per-frame update:
   * 1. Measures local mic RMS level (and optionally alerts Stalker on loud voice/scream)
   * 2. Updates Web Audio 3D listener orientation & remote teammate PannerNode + floor lowpass filter
   * 3. Measures remote teammate speaking RMS level for HUD/nameplate glow
   */
  public update(
    dt: number,
    inPlayingMatch: boolean,
    listenerPos: Vec3Like,
    listenerYaw: number,
    listenerPitch: number,
    listenerFloor: FloorNumber,
    remotePos: Vec3Like | null,
    remoteFloor: FloorNumber,
    masterMuted: boolean,
  ): void {
    if (this.disposed) return;
    const safeDt = clamp(dt, 0, 0.2);

    // Lazily wire local/remote Web Audio graphs once AudioContext is unlocked by a user gesture
    if (this.localStream && !this.localAnalyser) {
      this.setupLocalAnalyser();
    }
    if (this.remoteStream && !this.remoteSpatialBuilt) {
      this.setupRemoteSpatialGraph();
    }

    // 1. Local mic RMS + scream-attracts-stalker detection
    this.shoutCooldown = Math.max(0, this.shoutCooldown - safeDt);
    if (this.micEnabled && !this.micMuted && this.localAnalyser && this.localTimeDomain) {
      const rms = this.measureRms(this.localAnalyser, this.localTimeDomain);
      const scaled = clamp(rms * 3.4, 0, 1);
      this.localLevel = lerp(this.localLevel, scaled, Math.min(1, safeDt * 18));

      if (inPlayingMatch && this.voiceAttractsStalker && scaled > 0.26) {
        this.shoutSustainTimer += safeDt;
        if (this.shoutSustainTimer >= 0.16 && this.shoutCooldown <= 0) {
          this.shoutSustainTimer = 0;
          this.shoutCooldown = 1.45;
          this.callbacks.onShoutDetected?.(scaled);
        }
      } else {
        this.shoutSustainTimer = Math.max(0, this.shoutSustainTimer - safeDt * 2.0);
      }
    } else {
      this.localLevel = lerp(this.localLevel, 0, Math.min(1, safeDt * 14));
      this.shoutSustainTimer = 0;
    }

    // 2. Remote voice RMS
    if (this.remoteAnalyser && this.remoteTimeDomain && this.remoteHasAudio) {
      const rms = this.measureRms(this.remoteAnalyser, this.remoteTimeDomain);
      const scaled = clamp(rms * 3.6, 0, 1);
      this.remoteLevel = lerp(this.remoteLevel, scaled, Math.min(1, safeDt * 18));
    } else {
      this.remoteLevel = lerp(this.remoteLevel, 0, Math.min(1, safeDt * 12));
    }

    // 3. 3D spatialization + floor occlusion filter
    const ctx = this.callbacks.getAudioContext();
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const listener = ctx.listener;

    // Three.js camera forward vector for yaw/pitch (order YXZ)
    const cosPitch = Math.cos(listenerPitch);
    const fwdX = -Math.sin(listenerYaw) * cosPitch;
    const fwdY = Math.sin(listenerPitch);
    const fwdZ = -Math.cos(listenerYaw) * cosPitch;

    try {
      if (listener.positionX) {
        listener.positionX.setTargetAtTime(listenerPos.x, now, 0.03);
        listener.positionY.setTargetAtTime(listenerPos.y, now, 0.03);
        listener.positionZ.setTargetAtTime(listenerPos.z, now, 0.03);
        listener.forwardX.setTargetAtTime(fwdX, now, 0.03);
        listener.forwardY.setTargetAtTime(fwdY, now, 0.03);
        listener.forwardZ.setTargetAtTime(fwdZ, now, 0.03);
        listener.upX.setTargetAtTime(0, now, 0.03);
        listener.upY.setTargetAtTime(1, now, 0.03);
        listener.upZ.setTargetAtTime(0, now, 0.03);
      } else {
        listener.setPosition(listenerPos.x, listenerPos.y, listenerPos.z);
        listener.setOrientation(fwdX, fwdY, fwdZ, 0, 1, 0);
      }
    } catch {
      // Ignore browser AudioListener differences
    }

    if (!this.remotePanner || !this.remoteFilter || !this.remoteGain) return;

    if (masterMuted) {
      this.remoteGain.gain.setTargetAtTime(0, now, 0.04);
      return;
    }

    // In lobby or radio mode: clear full-map walkie-talkie voice right at listener
    const useSpatial = inPlayingMatch && this.voiceMode === 'spatial' && remotePos !== null;
    if (useSpatial && remotePos) {
      const floorDiff = Math.abs(remoteFloor - listenerFloor);
      const targetCutoff = floorDiff === 0 ? 16500 : floorDiff === 1 ? 1280 : 680;
      const targetGain = floorDiff === 0 ? 1.05 : floorDiff === 1 ? 0.82 : 0.62;

      this.remoteFilter.type = 'lowpass';
      this.remoteFilter.frequency.setTargetAtTime(targetCutoff, now, 0.08);
      this.remoteFilter.Q.setTargetAtTime(0.7, now, 0.08);
      this.remoteGain.gain.setTargetAtTime(targetGain, now, 0.06);

      try {
        if (this.remotePanner.positionX) {
          this.remotePanner.positionX.setTargetAtTime(remotePos.x, now, 0.04);
          this.remotePanner.positionY.setTargetAtTime(remotePos.y + 1.55, now, 0.04);
          this.remotePanner.positionZ.setTargetAtTime(remotePos.z, now, 0.04);
        } else {
          this.remotePanner.setPosition(remotePos.x, remotePos.y + 1.55, remotePos.z);
        }
      } catch {
        // Ignore
      }
    } else {
      // Walkie-talkie / lobby crystal-clear voice positioned at listener head
      this.remoteFilter.type = 'lowpass';
      this.remoteFilter.frequency.setTargetAtTime(inPlayingMatch ? 4600 : 18000, now, 0.08);
      this.remoteFilter.Q.setTargetAtTime(inPlayingMatch ? 1.2 : 0.7, now, 0.08);
      this.remoteGain.gain.setTargetAtTime(0.95, now, 0.06);

      try {
        if (this.remotePanner.positionX) {
          this.remotePanner.positionX.setTargetAtTime(listenerPos.x, now, 0.04);
          this.remotePanner.positionY.setTargetAtTime(listenerPos.y, now, 0.04);
          this.remotePanner.positionZ.setTargetAtTime(listenerPos.z, now, 0.04);
        } else {
          this.remotePanner.setPosition(listenerPos.x, listenerPos.y, listenerPos.z);
        }
      } catch {
        // Ignore
      }
    }
  }

  public dispose(): void {
    this.disposed = true;
    this.disableMic();
    this.endPeerSession();
  }

  private ensurePeerConnection(): void {
    if (this.pc || !this.isSupported()) return;

    const pc = new RTCPeerConnection({ iceServers: ICE_SERVERS });
    this.pc = pc;

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        this.callbacks.sendSignal({
          signalType: 'ice',
          candidate: event.candidate.toJSON(),
        });
      }
    };

    pc.onconnectionstatechange = () => {
      const st = pc.connectionState;
      this.peerConnected = st === 'connected';
      if (st === 'failed') {
        this.lastError = '语音 P2P 连接受限（游戏同步不受影响）';
      } else if (st === 'connected') {
        this.lastError = null;
      }
    };

    pc.ontrack = (event) => {
      const stream = event.streams[0] ?? new MediaStream([event.track]);
      this.remoteStream = stream;
      this.remoteHasAudio = true;
      this.setupRemoteSpatialGraph();
    };
  }

  private attachLocalTracksToPeer(): void {
    if (!this.pc || !this.localStream) return;
    const audioTrack = this.localStream.getAudioTracks()[0];
    if (!audioTrack) return;

    audioTrack.enabled = !this.micMuted;

    if (this.localAudioSender) {
      void this.localAudioSender.replaceTrack(audioTrack).catch(() => {
        // Ignore
      });
      return;
    }

    const existingSender = this.pc
      .getSenders()
      .find((s) => s.track?.kind === 'audio' || s.track === null);
    if (existingSender) {
      this.localAudioSender = existingSender;
      void existingSender.replaceTrack(audioTrack).catch(() => {
        // Ignore
      });
    } else {
      this.localAudioSender = this.pc.addTrack(audioTrack, this.localStream);
    }
  }

  private async negotiateOffer(): Promise<void> {
    if (!this.pc || !this.peerPresent || this.makingOffer) return;
    try {
      this.makingOffer = true;
      const offer = await this.pc.createOffer();
      if (this.pc.signalingState !== 'stable') return;
      await this.pc.setLocalDescription(offer);
      if (this.pc.localDescription) {
        this.callbacks.sendSignal({
          signalType: 'offer',
          sdp: this.pc.localDescription.toJSON(),
        });
      }
    } catch {
      // Non-fatal negotiation race
    } finally {
      this.makingOffer = false;
    }
  }

  private async flushPendingIce(): Promise<void> {
    if (!this.pc || !this.pc.remoteDescription) return;
    const queue = this.pendingIceCandidates.splice(0);
    for (const candidate of queue) {
      try {
        await this.pc.addIceCandidate(candidate);
      } catch {
        // Ignore stale candidate
      }
    }
  }

  private setupLocalAnalyser(): void {
    if (!this.localStream) return;
    const ctx = this.callbacks.getAudioContext();
    if (!ctx) return;

    try {
      const source = ctx.createMediaStreamSource(this.localStream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.72;
      source.connect(analyser);
      // IMPORTANT: Never connect localSource to ctx.destination (zero self-echo)
      this.localSource = source;
      this.localAnalyser = analyser;
      this.localTimeDomain = new Uint8Array(new ArrayBuffer(analyser.fftSize));
    } catch {
      // Ignore if AudioContext cannot bind stream yet
    }
  }

  private setupRemoteSpatialGraph(): void {
    if (!this.remoteStream) return;

    // Chromium workaround: keep a muted hidden <audio> bound to remote MediaStream
    // so Web Audio MediaStreamAudioSourceNode actually pulls decoded WebRTC audio frames.
    if (!this.hiddenAudioEl && typeof document !== 'undefined') {
      const el = document.createElement('audio');
      el.autoplay = true;
      el.muted = true;
      el.setAttribute('playsinline', 'true');
      el.style.display = 'none';
      document.body.appendChild(el);
      this.hiddenAudioEl = el;
    }
    if (this.hiddenAudioEl) {
      this.hiddenAudioEl.srcObject = this.remoteStream;
      void this.hiddenAudioEl.play().catch(() => {
        // Autoplay unlocks on user gesture
      });
    }

    const ctx = this.callbacks.getAudioContext();
    if (!ctx || this.remoteSpatialBuilt) return;

    try {
      const source = ctx.createMediaStreamSource(this.remoteStream);
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 16500;

      const panner = ctx.createPanner();
      panner.panningModel = 'HRTF';
      panner.distanceModel = 'inverse';
      panner.refDistance = 2.2;
      panner.maxDistance = 24;
      panner.rolloffFactor = 1.35;

      const gain = ctx.createGain();
      gain.gain.value = 1.0;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.72;

      source.connect(analyser);
      source.connect(filter);
      filter.connect(panner);
      panner.connect(gain);
      gain.connect(ctx.destination);

      this.remoteSource = source;
      this.remoteFilter = filter;
      this.remotePanner = panner;
      this.remoteGain = gain;
      this.remoteAnalyser = analyser;
      this.remoteTimeDomain = new Uint8Array(new ArrayBuffer(analyser.fftSize));
      this.remoteSpatialBuilt = true;
    } catch {
      // Fallback: unmute hidden audio element if spatial graph fails
      if (this.hiddenAudioEl) {
        this.hiddenAudioEl.muted = false;
      }
    }
  }

  private teardownRemoteAudio(): void {
    for (const node of [
      this.remoteSource,
      this.remoteFilter,
      this.remotePanner,
      this.remoteGain,
      this.remoteAnalyser,
    ]) {
      if (node) {
        try {
          node.disconnect();
        } catch {
          // Ignore
        }
      }
    }
    this.remoteSource = null;
    this.remoteFilter = null;
    this.remotePanner = null;
    this.remoteGain = null;
    this.remoteAnalyser = null;
    this.remoteTimeDomain = null;
    this.remoteSpatialBuilt = false;
    this.remoteStream = null;

    if (this.hiddenAudioEl) {
      this.hiddenAudioEl.srcObject = null;
      this.hiddenAudioEl.remove();
      this.hiddenAudioEl = null;
    }
  }

  private measureRms(analyser: AnalyserNode, buffer: Uint8Array<ArrayBuffer>): number {
    analyser.getByteTimeDomainData(buffer);
    let sumSq = 0;
    for (let i = 0; i < buffer.length; i += 1) {
      const norm = (buffer[i] - 128) / 128;
      sumSq += norm * norm;
    }
    return Math.sqrt(sumSq / buffer.length);
  }
}
