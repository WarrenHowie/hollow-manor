import { clamp, dist3D, lerp } from '../core/math.ts';
import type { FloorNumber, Vec3Like } from '../core/types.ts';
import { SHARED_ICE_SERVERS } from './iceServers.ts';
import type {
  RtcSignalPayload,
  VoiceMode,
  VoiceStateSnapshot,
} from './protocol.ts';

export interface SpatialVoiceCallbacks {
  sendSignal: (signal: RtcSignalPayload) => void;
  getAudioContext: () => AudioContext | null;
  onShoutDetected?: (level: number) => void;
  onToast?: (message: string, tone?: 'info' | 'warn' | 'danger' | 'success') => void;
}

export interface RemoteVoiceVolumeInput {
  masterMuted: boolean;
  inPlayingMatch: boolean;
  voiceMode: VoiceMode;
  listenerPos: Vec3Like;
  listenerFloor: FloorNumber;
  remotePos: Vec3Like | null;
  remoteFloor: FloorNumber;
  localMicActive: boolean;
  localSpeakingLevel: number;
}

/**
 * Pure volume curve for native <audio> WebRTC playback:
 * - Preserves 3D proximity & cross-floor attenuation in 'spatial' mode and steady volume in 'radio'/lobby mode.
 * - Caps speaker output when local mic is live and gently ducks speaker playback while the local player is
 *   speaking so hardware/WebRTC AEC stays inside its linear range (eliminating echo loops on speakerphone).
 */
export function computeRemoteVoiceVolume(input: RemoteVoiceVolumeInput): number {
  if (input.masterMuted) return 0;

  // Keep speaker headroom under 1.0 when local mic is open so speaker distortion never defeats hardware AEC
  const maxSafeGain = input.localMicActive ? 0.78 : 0.92;
  let baseGain = maxSafeGain;

  const useSpatial =
    input.inPlayingMatch && input.voiceMode === 'spatial' && input.remotePos !== null;

  if (useSpatial && input.remotePos) {
    const d = dist3D(input.listenerPos, {
      x: input.remotePos.x,
      y: input.remotePos.y + 1.55,
      z: input.remotePos.z,
    });
    const floorDiff = Math.abs(input.remoteFloor - input.listenerFloor);
    const floorScale = floorDiff === 0 ? 1.0 : floorDiff === 1 ? 0.54 : 0.28;
    const distScale = clamp(2.4 / Math.max(2.4, d), 0.06, 1.0);
    baseGain = clamp(distScale * floorScale * maxSafeGain, 0.04, maxSafeGain);
  } else if (input.inPlayingMatch) {
    // Radio mode in-game: clear steady voice without speaker clipping
    baseGain = input.localMicActive ? 0.74 : 0.88;
  }

  // Soft anti-feedback ducking when local player is actively speaking on an open mic
  if (input.localMicActive && input.localSpeakingLevel > 0.14) {
    const duckT = clamp((input.localSpeakingLevel - 0.14) / 0.36, 0, 1);
    const duckFactor = lerp(1.0, 0.52, duckT);
    baseGain *= duckFactor;
  }

  return clamp(baseGain, 0, 1);
}

/**
 * Echo-Free WebRTC Proximity Spatial Voice Chat engine.
 *
 * Key anti-echo design:
 * 1. Remote WebRTC MediaStream is played EXCLUSIVELY through a single native `<audio playsinline>`
 *    element (WebRTC ADM playout) and NEVER routed through `AudioContext.destination` or
 *    `ctx.createMediaStreamSource(remoteStream)`. This avoids Chromium's `crbug/687574`
 *    (where Web Audio bypasses browser AEC) AND prevents dual-pipeline double-audio echo.
 * 2. Local mic requests mono (`channelCount: 1`) + `echoCancellation` + `noiseSuppression` +
 *    `autoGainControl` so AEC converges quickly even on phone/laptop speakerphone.
 * 3. `localSource -> localAnalyser` is strictly receive-only and NEVER connected to `ctx.destination`.
 * 4. 3D proximity & floor attenuation + soft anti-feedback ducking smoothly drive `remoteAudioEl.volume`.
 * 5. Remote speaking meter reads WebRTC `inbound-rtp` stats (`audioLevel`) directly (0 audio side-effects).
 */
export class SpatialVoiceChat {
  private readonly callbacks: SpatialVoiceCallbacks;

  private pc: RTCPeerConnection | null = null;
  private isPolite = true;
  private makingOffer = false;
  private ignoreOffer = false;
  private pendingNegotiation = false;
  private peerPresent = false;
  private pendingIceCandidates: RTCIceCandidateInit[] = [];
  private lastIceRestartAt = 0;

  // Local mic capture & analyser (strictly never connected to destination)
  private localStream: MediaStream | null = null;
  private localSource: MediaStreamAudioSourceNode | null = null;
  private localAnalyser: AnalyserNode | null = null;
  private localTimeDomain: Uint8Array<ArrayBuffer> | null = null;
  private localAudioSender: RTCRtpSender | null = null;

  // Single native <audio> playback element (preserves browser/OS hardware AEC)
  private remoteStream: MediaStream | null = null;
  private remoteAudioEl: HTMLAudioElement | null = null;
  private currentRemoteVolume = 0.78;

  // Inbound RTP meter (feeds remoteLevel cleanly across Chrome, Edge, Safari, iOS & Android)
  private statsPollTimer = 0;
  private statsPollInFlight = false;
  private inboundRtpLevel = 0;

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
    this.unlockPlayback();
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
   * Call on any user click/tap gesture so mobile browsers unlock remote <audio> playback
   * and resume an interrupted/suspended AudioContext.
   */
  public unlockPlayback(): void {
    if (this.disposed) return;
    const ctx = this.callbacks.getAudioContext();
    if (ctx && ctx.state !== 'running') {
      try {
        void ctx.resume().catch(() => {
          // Ignore autoplay restriction
        });
      } catch {
        // Ignore
      }
    }
    if (this.remoteAudioEl && this.remoteStream) {
      if (this.remoteAudioEl.srcObject !== this.remoteStream) {
        this.remoteAudioEl.srcObject = this.remoteStream;
      }
      if (this.remoteAudioEl.paused) {
        void this.remoteAudioEl.play().catch(() => {
          // Will retry on next user gesture
        });
      }
    }
  }

  /**
   * Call when a second peer is present in the same multiplayer room.
   * Host acts as impolite offerer, guest acts as polite answerer (Perfect Negotiation).
   */
  public startPeerSession(role: 'host' | 'guest'): void {
    if (this.disposed || !this.isSupported()) return;
    const nextPolite = role === 'guest';

    // Guard against duplicate startPeerSession calls for the same active session
    if (this.peerPresent && this.pc && this.isPolite === nextPolite) {
      return;
    }

    this.isPolite = nextPolite;
    this.peerPresent = true;
    this.ensurePeerConnection();

    // Only the offerer (host) pre-creates a sendrecv transceiver; the guest receives it via
    // the host's offer so Unified Plan never creates an orphaned mid=null second transceiver.
    if (this.pc && role === 'host') {
      const audioTr = this.getAudioTransceiver();
      if (!audioTr) {
        try {
          this.pc.addTransceiver('audio', { direction: 'sendrecv' });
        } catch {
          // Fallback silently
        }
      }
    }

    if (this.localStream && this.pc) {
      void this.attachLocalTracksToPeer().then(() => {
        if (role === 'host') {
          this.requestNegotiation();
        } else {
          this.callbacks.sendSignal({ signalType: 'voice_hello' });
        }
      });
      return;
    }

    if (role === 'host') {
      this.requestNegotiation();
    } else {
      this.callbacks.sendSignal({ signalType: 'voice_hello' });
    }
  }

  public endPeerSession(): void {
    this.peerPresent = false;
    this.peerConnected = false;
    this.remoteHasAudio = false;
    this.remoteLevel = 0;
    this.inboundRtpLevel = 0;
    this.pendingNegotiation = false;
    this.pendingIceCandidates = [];
    this.teardownRemoteAudio();

    if (this.pc) {
      try {
        this.pc.onicecandidate = null;
        this.pc.ontrack = null;
        this.pc.onconnectionstatechange = null;
        this.pc.oniceconnectionstatechange = null;
        this.pc.onsignalingstatechange = null;
        this.pc.onnegotiationneeded = null;
        this.pc.close();
      } catch {
        // Ignore
      }
      this.pc = null;
      this.localAudioSender = null;
    }
  }

  /**
   * Injects a custom local MediaStream (used both by enableMic and automated verification).
   */
  public async attachExternalLocalStream(stream: MediaStream): Promise<boolean> {
    if (this.disposed) {
      for (const t of stream.getTracks()) t.stop();
      return false;
    }

    // Stop any previous local stream tracks cleanly before replacing
    if (this.localStream && this.localStream !== stream) {
      for (const t of this.localStream.getTracks()) {
        try {
          t.stop();
        } catch {
          // Ignore
        }
      }
    }
    if (this.localSource) {
      try {
        this.localSource.disconnect();
      } catch {
        // Ignore
      }
      this.localSource = null;
      this.localAnalyser = null;
      this.localTimeDomain = null;
    }

    this.localStream = stream;
    this.micEnabled = true;
    this.micMuted = false;
    this.lastError = null;
    this.setupLocalAnalyser();
    this.unlockPlayback();

    if (this.peerPresent) {
      this.ensurePeerConnection();
      await this.attachLocalTracksToPeer();
      this.requestNegotiation();
    }
    return true;
  }

  public async enableMic(): Promise<boolean> {
    if (this.disposed) return false;
    if (!this.isSupported()) {
      const insecureHttp =
        typeof window !== 'undefined' && window.isSecureContext === false;
      this.lastError = insecureHttp
        ? '当前为非加密局域网链接（HTTP），浏览器已限制麦克风；改用 HTTPS 线上链接访问即可开麦'
        : '当前浏览器环境暂不支持麦克风语音，建议改用系统浏览器打开';
      this.callbacks.onToast?.(this.lastError, 'warn');
      return false;
    }

    this.unlockPlayback();

    if (this.localStream && this.micEnabled) {
      this.setMicMuted(false);
      return true;
    }

    try {
      // Request mono + full browser/hardware AEC, NS, AGC for crisp echo-free voice
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: { ideal: true },
          noiseSuppression: { ideal: true },
          autoGainControl: { ideal: true },
          channelCount: { ideal: 1 },
        },
        video: false,
      });

      const ok = await this.attachExternalLocalStream(stream);
      if (ok) {
        this.callbacks.onToast?.('麦克风已开启（已启用硬件回声消除，按 V 静音，按 B 切 3D/对讲）', 'success');
      }
      return ok;
    } catch (err) {
      const name = err instanceof DOMException ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        this.lastError = '麦克风权限被拒绝，请在浏览器地址栏或系统设置中允许麦克风';
      } else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
        this.lastError = '未检测到可用麦克风设备';
      } else {
        this.lastError = '无法开启麦克风，请检查 HTTPS 地址与系统麦克风权限';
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
    this.unlockPlayback();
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
        if (this.localStream) {
          await this.attachLocalTracksToPeer();
        }
        this.requestNegotiation();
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

        if (offerCollision && this.isPolite) {
          try {
            await pc.setLocalDescription({ type: 'rollback' });
          } catch {
            // Continue setting remote description directly
          }
        }

        await pc.setRemoteDescription(desc);
        await this.flushPendingIce();

        if (desc.type === 'offer') {
          if (this.localStream) {
            await this.attachLocalTracksToPeer();
          } else {
            // Ensure receive side is open even before local mic is turned on
            const tr = this.getAudioTransceiver();
            if (tr && tr.direction === 'inactive') {
              tr.direction = 'recvonly';
            }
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

        // Flush any queued renegotiation (e.g. mic was enabled mid-handshake)
        if (this.pendingNegotiation && pc.signalingState === 'stable') {
          this.pendingNegotiation = false;
          void this.negotiateOffer();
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
      // Recover gracefully from transient glare
    }
  }

  /**
   * Per-frame update:
   * 1. Measures local mic RMS level (and optionally alerts Stalker on loud voice/scream)
   * 2. Polls WebRTC inbound-rtp audioLevel for real-time teammate speaking UI meter
   * 3. Smoothly updates single native `<audio>` volume for 3D distance/floor attenuation + anti-echo ducking
   */
  public update(
    dt: number,
    inPlayingMatch: boolean,
    listenerPos: Vec3Like,
    _listenerYaw: number,
    _listenerPitch: number,
    listenerFloor: FloorNumber,
    remotePos: Vec3Like | null,
    remoteFloor: FloorNumber,
    masterMuted: boolean,
  ): void {
    if (this.disposed) return;
    const safeDt = clamp(dt, 0, 0.2);

    // Lazily wire local mic analyser once AudioContext is unlocked by a user gesture
    if (this.localStream && !this.localAnalyser) {
      this.setupLocalAnalyser();
    }

    // Poll inbound WebRTC RTP audio stats (~6 Hz) for smooth remote speaking indicator
    if (this.pc && this.peerConnected) {
      this.statsPollTimer += safeDt;
      if (this.statsPollTimer >= 0.16 && !this.statsPollInFlight) {
        this.statsPollTimer = 0;
        void this.pollInboundAudioLevel();
      }
    } else {
      this.inboundRtpLevel = 0;
    }

    // 1. Local mic RMS + scream-attracts-stalker detection
    const localMicLive = this.micEnabled && !this.micMuted;
    this.shoutCooldown = Math.max(0, this.shoutCooldown - safeDt);
    if (localMicLive && this.localAnalyser && this.localTimeDomain) {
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

    // 2. Remote voice RMS meter (purely from inbound-rtp stats, zero Web Audio side-effects)
    this.remoteLevel = lerp(this.remoteLevel, this.inboundRtpLevel, Math.min(1, safeDt * 16));

    // 3. Single native <audio> playback path (browser/OS AEC always engaged, zero double-audio echo!)
    if (this.remoteAudioEl) {
      const targetVol = computeRemoteVoiceVolume({
        masterMuted,
        inPlayingMatch,
        voiceMode: this.voiceMode,
        listenerPos,
        listenerFloor,
        remotePos,
        remoteFloor,
        localMicActive: localMicLive,
        localSpeakingLevel: this.localLevel,
      });

      this.currentRemoteVolume = lerp(
        this.currentRemoteVolume,
        targetVol,
        Math.min(1, safeDt * 12),
      );
      this.remoteAudioEl.muted = masterMuted || targetVol <= 0.001;
      if (!this.remoteAudioEl.muted) {
        try {
          this.remoteAudioEl.volume = clamp(this.currentRemoteVolume, 0, 1);
        } catch {
          // iOS Safari treats HTMLAudioElement.volume as read-only
        }
      }
    }
  }

  public dispose(): void {
    this.disposed = true;
    this.disableMic();
    this.endPeerSession();
  }

  private getAudioTransceiver(): RTCRtpTransceiver | null {
    if (!this.pc) return null;
    const active = this.pc
      .getTransceivers()
      .filter(
        (tr) =>
          tr.direction !== 'stopped' &&
          (tr.receiver.track?.kind === 'audio' || tr.sender.track?.kind === 'audio'),
      );
    return active.find((tr) => tr.mid !== null) ?? active[0] ?? null;
  }

  private ensurePeerConnection(): void {
    if (this.pc || !this.isSupported()) return;

    const pc = new RTCPeerConnection({ iceServers: SHARED_ICE_SERVERS });
    this.pc = pc;

    pc.onicecandidate = (event) => {
      if (event.candidate) {
        this.callbacks.sendSignal({
          signalType: 'ice',
          candidate: event.candidate.toJSON(),
        });
      }
    };

    const handleConnChange = (): void => {
      const st = pc.connectionState;
      const ice = pc.iceConnectionState;
      this.peerConnected = st === 'connected' || ice === 'connected' || ice === 'completed';

      if (this.peerConnected) {
        this.lastError = null;
        this.unlockPlayback();
      } else if (st === 'failed' || ice === 'failed') {
        const now = Date.now();
        if (now - this.lastIceRestartAt > 8000) {
          this.lastIceRestartAt = now;
          if (!this.isPolite) {
            void this.negotiateOffer(true);
          } else {
            this.callbacks.sendSignal({ signalType: 'voice_hello' });
          }
        }
        this.lastError = '语音点对点穿透受限（若跨网/开代理，可关闭代理或切同一网络重试）';
      }
    };

    pc.onconnectionstatechange = handleConnChange;
    pc.oniceconnectionstatechange = handleConnChange;

    pc.onsignalingstatechange = () => {
      if (pc.signalingState === 'stable' && this.pendingNegotiation) {
        this.pendingNegotiation = false;
        void this.negotiateOffer();
      }
    };

    pc.ontrack = (event) => {
      if (event.track.kind !== 'audio') return;
      const stream = event.streams[0] ?? new MediaStream([event.track]);
      if (this.remoteStream === stream && this.remoteAudioEl?.srcObject === stream) {
        this.remoteHasAudio = true;
        return;
      }
      this.remoteStream = stream;
      this.remoteHasAudio = true;
      this.setupRemoteAudioOutput();
    };
  }

  private async attachLocalTracksToPeer(): Promise<void> {
    if (!this.pc || !this.localStream) return;
    const audioTrack = this.localStream.getAudioTracks()[0];
    if (!audioTrack) return;

    audioTrack.enabled = !this.micMuted;

    // Always force the negotiated audio transceiver direction to 'sendrecv' so a session
    // initially negotiated without a mic ('recvonly'/'inactive') transmits RTP once unmuted.
    const audioTr = this.getAudioTransceiver();
    if (audioTr) {
      if (audioTr.direction !== 'sendrecv') {
        audioTr.direction = 'sendrecv';
      }
      this.localAudioSender = audioTr.sender;
      try {
        await audioTr.sender.replaceTrack(audioTrack);
      } catch {
        // Fallback silently
      }
      return;
    }

    const existingSender = this.pc
      .getSenders()
      .find((s) => s.track?.kind === 'audio' || s.track === null);
    if (existingSender) {
      this.localAudioSender = existingSender;
      try {
        await existingSender.replaceTrack(audioTrack);
      } catch {
        // Ignore
      }
    } else {
      const tr = this.pc.addTransceiver(audioTrack, {
        direction: 'sendrecv',
        streams: [this.localStream],
      });
      this.localAudioSender = tr.sender;
    }
  }

  private requestNegotiation(): void {
    if (!this.pc || !this.peerPresent) return;
    if (this.makingOffer || this.pc.signalingState !== 'stable') {
      this.pendingNegotiation = true;
      return;
    }
    void this.negotiateOffer();
  }

  private async negotiateOffer(iceRestart = false): Promise<void> {
    if (!this.pc || !this.peerPresent) return;
    if (this.makingOffer || this.pc.signalingState !== 'stable') {
      this.pendingNegotiation = true;
      return;
    }

    try {
      this.makingOffer = true;
      if (this.localStream) {
        await this.attachLocalTracksToPeer();
      }
      const offer = await this.pc.createOffer(iceRestart ? { iceRestart: true } : undefined);
      if (this.pc.signalingState !== 'stable') {
        this.pendingNegotiation = true;
        return;
      }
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
      if (this.pendingNegotiation && this.pc?.signalingState === 'stable') {
        this.pendingNegotiation = false;
        void this.negotiateOffer();
      }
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

  private async pollInboundAudioLevel(): Promise<void> {
    if (!this.pc || this.disposed) return;
    this.statsPollInFlight = true;
    try {
      const stats = await this.pc.getStats();
      let level = 0;

      stats.forEach((report) => {
        if (report.type === 'inbound-rtp' && report.kind === 'audio') {
          const r = report as unknown as {
            audioLevel?: number;
            packetsReceived?: number;
          };
          if (typeof r.packetsReceived === 'number' && r.packetsReceived > 0) {
            this.remoteHasAudio = true;
          }
          if (typeof r.audioLevel === 'number') {
            level = Math.max(level, clamp(r.audioLevel * 2.4, 0, 1));
          }
        }
      });

      this.inboundRtpLevel = level;
    } catch {
      // Ignore stats failure on closing peer connection
    } finally {
      this.statsPollInFlight = false;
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

  private setupRemoteAudioOutput(): void {
    if (!this.remoteStream) return;

    if (!this.remoteAudioEl && typeof document !== 'undefined') {
      // Ensure no orphan remote audio tags exist in the DOM (prevents stacked duplicate audio)
      for (const stale of Array.from(document.querySelectorAll('audio[data-hm-voice="remote"]'))) {
        try {
          (stale as HTMLAudioElement).srcObject = null;
          stale.remove();
        } catch {
          // Ignore
        }
      }
      const el = document.createElement('audio');
      el.autoplay = true;
      el.setAttribute('playsinline', 'true');
      el.setAttribute('webkit-playsinline', 'true');
      el.setAttribute('data-hm-voice', 'remote');
      el.style.display = 'none';
      document.body.appendChild(el);
      this.remoteAudioEl = el;
    }

    if (this.remoteAudioEl) {
      if (this.remoteAudioEl.srcObject !== this.remoteStream) {
        this.remoteAudioEl.srcObject = this.remoteStream;
      }
      this.remoteAudioEl.muted = false;
      try {
        this.remoteAudioEl.volume = clamp(this.currentRemoteVolume, 0, 1);
      } catch {
        // Ignore read-only volume on iOS Safari
      }
      void this.remoteAudioEl.play().catch(() => {
        // Will retry cleanly via unlockPlayback() on next click/tap
      });
    }
  }

  private teardownRemoteAudio(): void {
    this.remoteStream = null;
    if (this.remoteAudioEl) {
      try {
        this.remoteAudioEl.pause();
        this.remoteAudioEl.srcObject = null;
        this.remoteAudioEl.remove();
      } catch {
        // Ignore
      }
      this.remoteAudioEl = null;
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
