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

/**
 * WebKit / iOS Safari (and iPadOS) have a long-standing bug where Web Audio
 * MediaStreamAudioSourceNode reads all-zero samples from remote RTCPeerConnection
 * audio streams. Route remote playback directly through an unmuted <audio playsinline>
 * element with 3D distance/floor volume attenuation on WebKit/iOS devices, and also
 * auto-fallback on any browser if inbound RTP audio arrives while Web Audio reads silence.
 */
function detectWebKitDirectAudioRequired(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  const isIOS =
    /iPad|iPhone|iPod/i.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isSafari = /Safari/i.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR|Android/i.test(ua);
  return isIOS || isSafari;
}

/**
 * WebRTC + Web Audio 3D Proximity Spatial Voice Chat engine.
 * - Routes remote peer MediaStream through Web Audio BiquadFilter (floor occlusion)
 *   + 3D PannerNode (HRTF distance & azimuth), with automatic direct <audio> playback
 *   fallback (3D distance/floor volume curve) for iOS Safari / mobile WebKit.
 * - Always forces audio transceiver direction='sendrecv' on mic enable + queues
 *   renegotiation when signalingState isn't stable so PC <-> Mobile bi-directional
 *   voice works reliably regardless of who clicks "开麦" first.
 * - Never routes local microphone to speakers (zero self-echo).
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

  // Local mic capture & analyser
  private localStream: MediaStream | null = null;
  private localSource: MediaStreamAudioSourceNode | null = null;
  private localAnalyser: AnalyserNode | null = null;
  private localTimeDomain: Uint8Array<ArrayBuffer> | null = null;
  private localAudioSender: RTCRtpSender | null = null;

  // Remote audio playback & spatial pipeline
  private remoteStream: MediaStream | null = null;
  private remoteAudioEl: HTMLAudioElement | null = null;
  private remoteSource: MediaStreamAudioSourceNode | null = null;
  private remoteFilter: BiquadFilterNode | null = null;
  private remotePanner: PannerNode | null = null;
  private remoteGain: GainNode | null = null;
  private remoteAnalyser: AnalyserNode | null = null;
  private remoteTimeDomain: Uint8Array<ArrayBuffer> | null = null;
  private remoteSpatialBuilt = false;
  private useDirectAudioPlayback = detectWebKitDirectAudioRequired();

  // Inbound RTP health monitor (detects Web Audio silence & feeds remoteLevel on iOS)
  private statsPollTimer = 0;
  private silentWebAudioStrikes = 0;
  private lastInboundAudioEnergy = 0;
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
      void this.remoteAudioEl.play().catch(() => {
        // Will retry on next user gesture
      });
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

    // Ensure a sendrecv audio transceiver exists upfront so either side can hear immediately
    if (this.pc) {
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
      this.attachLocalTracksToPeer();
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
    this.silentWebAudioStrikes = 0;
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

    this.localStream = stream;
    this.micEnabled = true;
    this.micMuted = false;
    this.lastError = null;
    this.setupLocalAnalyser();
    this.unlockPlayback();

    if (this.peerPresent) {
      this.ensurePeerConnection();
      this.attachLocalTracksToPeer();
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
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
        video: false,
      });

      const ok = await this.attachExternalLocalStream(stream);
      if (ok) {
        this.callbacks.onToast?.('麦克风已开启（按 V 静音，按 B 切 3D近距/对讲）', 'success');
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
          this.attachLocalTracksToPeer();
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
            this.attachLocalTracksToPeer();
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
   * 2. Updates Web Audio 3D listener + PannerNode OR direct <audio> 3D distance/floor volume
   * 3. Polls WebRTC inbound-rtp stats to verify audio packets and auto-fallback if Web Audio is silent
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
    if (this.remoteStream && !this.remoteSpatialBuilt && !this.useDirectAudioPlayback) {
      this.setupRemoteAudioOutput();
    }

    // Periodically poll inbound WebRTC RTP audio stats for real-device health & fallback detection
    if (this.pc && this.peerConnected) {
      this.statsPollTimer += safeDt;
      if (this.statsPollTimer >= 1.0) {
        this.statsPollTimer = 0;
        void this.pollInboundAudioHealth();
      }
    } else {
      this.inboundRtpLevel = 0;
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

    // 2. Remote voice RMS (from Web Audio analyser or WebRTC inbound-rtp stats in direct mode)
    let measuredRemote = 0;
    if (!this.useDirectAudioPlayback && this.remoteAnalyser && this.remoteTimeDomain && this.remoteHasAudio) {
      measuredRemote = clamp(this.measureRms(this.remoteAnalyser, this.remoteTimeDomain) * 3.6, 0, 1);
    }
    const combinedRemote = Math.max(measuredRemote, this.inboundRtpLevel);
    this.remoteLevel = lerp(this.remoteLevel, combinedRemote, Math.min(1, safeDt * 16));

    // 3. Direct <audio> playback path (iOS Safari / mobile WebKit / auto-fallback)
    const useSpatial = inPlayingMatch && this.voiceMode === 'spatial' && remotePos !== null;
    if (this.useDirectAudioPlayback) {
      if (this.remoteAudioEl) {
        this.remoteAudioEl.muted = masterMuted;
        if (!masterMuted) {
          if (useSpatial && remotePos) {
            const d = dist3D(listenerPos, {
              x: remotePos.x,
              y: remotePos.y + 1.55,
              z: remotePos.z,
            });
            const floorDiff = Math.abs(remoteFloor - listenerFloor);
            const floorScale = floorDiff === 0 ? 1.0 : floorDiff === 1 ? 0.65 : 0.42;
            const distScale = clamp(2.4 / Math.max(2.4, d), 0.12, 1.0);
            this.remoteAudioEl.volume = clamp(distScale * floorScale, 0.08, 1.0);
          } else {
            this.remoteAudioEl.volume = 1.0;
          }
        }
      }
      return;
    }

    // 4. Web Audio 3D HRTF Spatialization + Floor Occlusion Filter
    const ctx = this.callbacks.getAudioContext();
    if (!ctx || ctx.state !== 'running') {
      // If AudioContext isn't running yet, let direct <audio> pass audio cleanly until unlocked
      if (this.remoteAudioEl && this.remoteHasAudio) {
        this.remoteAudioEl.muted = masterMuted;
        this.remoteAudioEl.volume = masterMuted ? 0 : 0.95;
      }
      return;
    }

    // AudioContext is running and spatial graph is built -> mute hidden <audio> to avoid double audio
    if (this.remoteAudioEl && this.remoteSpatialBuilt) {
      this.remoteAudioEl.muted = true;
    }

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
      this.remoteGain.gain.setTargetAtTime(0.98, now, 0.06);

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

  private getAudioTransceiver(): RTCRtpTransceiver | null {
    if (!this.pc) return null;
    return (
      this.pc
        .getTransceivers()
        .find(
          (tr) =>
            tr.receiver.track?.kind === 'audio' || tr.sender.track?.kind === 'audio',
        ) ?? null
    );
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
      this.remoteStream = stream;
      this.remoteHasAudio = true;
      this.setupRemoteAudioOutput();
    };
  }

  private attachLocalTracksToPeer(): void {
    if (!this.pc || !this.localStream) return;
    const audioTrack = this.localStream.getAudioTracks()[0];
    if (!audioTrack) return;

    audioTrack.enabled = !this.micMuted;

    // CRITICAL FIX: Always force the audio transceiver direction to 'sendrecv' so a
    // session that initially negotiated without a mic ('recvonly'/'inactive') actually
    // transmits RTP audio packets once the user enables their microphone!
    const audioTr = this.getAudioTransceiver();
    if (audioTr) {
      if (audioTr.direction !== 'sendrecv') {
        audioTr.direction = 'sendrecv';
      }
      this.localAudioSender = audioTr.sender;
      void audioTr.sender.replaceTrack(audioTrack).catch(() => {
        // Fallback: addTrack if replaceTrack fails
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
        this.attachLocalTracksToPeer();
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

  private async pollInboundAudioHealth(): Promise<void> {
    if (!this.pc || this.disposed) return;
    try {
      const stats = await this.pc.getStats();
      let level = 0;
      let energyDelta = 0;

      stats.forEach((report) => {
        if (report.type === 'inbound-rtp' && report.kind === 'audio') {
          const r = report as unknown as {
            audioLevel?: number;
            totalAudioEnergy?: number;
            packetsReceived?: number;
          };
          if (typeof r.packetsReceived === 'number' && r.packetsReceived > 0) {
            this.remoteHasAudio = true;
          }
          if (typeof r.audioLevel === 'number') {
            level = Math.max(level, clamp(r.audioLevel * 2.4, 0, 1));
          }
          if (typeof r.totalAudioEnergy === 'number') {
            energyDelta = Math.max(0, r.totalAudioEnergy - this.lastInboundAudioEnergy);
            this.lastInboundAudioEnergy = r.totalAudioEnergy;
          }
        }
      });

      this.inboundRtpLevel = level;

      // Auto-fallback: if RTP audio is actively arriving but Web Audio analyser reads 0.000
      // (known browser quirk on some mobile/WebKit engines), switch to unmuted <audio> output!
      if (!this.useDirectAudioPlayback && this.remoteSpatialBuilt && (level > 0.04 || energyDelta > 0.0002)) {
        const waRms =
          this.remoteAnalyser && this.remoteTimeDomain
            ? this.measureRms(this.remoteAnalyser, this.remoteTimeDomain)
            : 0;
        if (waRms < 0.001) {
          this.silentWebAudioStrikes += 1;
          if (this.silentWebAudioStrikes >= 2) {
            this.switchToDirectAudioFallback();
          }
        } else {
          this.silentWebAudioStrikes = 0;
        }
      }
    } catch {
      // Ignore stats failure on closing peer connection
    }
  }

  private switchToDirectAudioFallback(): void {
    this.useDirectAudioPlayback = true;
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

    if (this.remoteAudioEl) {
      this.remoteAudioEl.muted = false;
      this.remoteAudioEl.volume = 1.0;
      void this.remoteAudioEl.play().catch(() => {
        // Retry on next user gesture
      });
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
      const el = document.createElement('audio');
      el.autoplay = true;
      el.setAttribute('playsinline', 'true');
      el.setAttribute('webkit-playsinline', 'true');
      el.style.display = 'none';
      document.body.appendChild(el);
      this.remoteAudioEl = el;
    }

    if (this.remoteAudioEl) {
      this.remoteAudioEl.srcObject = this.remoteStream;
      // On WebKit/iOS or before Web Audio graph is built, play unmuted directly so audio is never lost
      this.remoteAudioEl.muted = !this.useDirectAudioPlayback && this.remoteSpatialBuilt;
      this.remoteAudioEl.volume = 1.0;
      void this.remoteAudioEl.play().catch(() => {
        // Will retry cleanly via unlockPlayback() on next click/tap
      });
    }

    if (this.useDirectAudioPlayback) {
      return;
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

      if (this.remoteAudioEl && ctx.state === 'running') {
        this.remoteAudioEl.muted = true;
      }
    } catch {
      this.useDirectAudioPlayback = true;
      if (this.remoteAudioEl) {
        this.remoteAudioEl.muted = false;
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

    if (this.remoteAudioEl) {
      this.remoteAudioEl.srcObject = null;
      this.remoteAudioEl.remove();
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
