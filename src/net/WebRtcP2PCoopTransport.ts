import { isPublicIceCandidate, SHARED_ICE_SERVERS } from './iceServers.ts';
import { decodeP2PSignalToken, encodeP2PSignalToken } from './p2pToken.ts';
import type {
  CoopRoomState,
  CoopTransport,
  CoopTransportCallbacks,
  GameEventPayload,
  HostWorldTickPayload,
  PlayerPosePayload,
  RoomMember,
  RoomOptions,
  RtcSignalPayload,
} from './protocol.ts';

const ROOM_CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const ICE_GRACE_AFTER_PUBLIC_CANDIDATE_MS = 1100;
const ICE_MAX_WAIT_MS = 6500;
const P2P_CONNECT_TIMEOUT_MS = 14_000;
const PING_INTERVAL_MS = 5000;

function generateVisualRoomCode(): string {
  let code = '';
  for (let i = 0; i < 4; i += 1) {
    code += ROOM_CODE_ALPHABET[Math.floor(Math.random() * ROOM_CODE_ALPHABET.length)];
  }
  return code;
}

function generatePeerId(): string {
  return `p2p_${Math.random().toString(16).slice(2, 10)}${Date.now().toString(16).slice(-4)}`;
}

/**
 * Waits until ICE gathering finishes or a practical non-trickle bundle of candidates
 * has been collected, preventing sluggish/unreachable STUN servers from stalling UX.
 */
function waitForIceGathering(pc: RTCPeerConnection): Promise<void> {
  if (pc.iceGatheringState === 'complete') {
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    let settled = false;
    let graceTimer: number | null = null;

    const finish = (): void => {
      if (settled) return;
      settled = true;
      pc.removeEventListener('icegatheringstatechange', onStateChange);
      pc.removeEventListener('icecandidate', onCandidate);
      window.clearTimeout(hardTimer);
      if (graceTimer !== null) window.clearTimeout(graceTimer);
      resolve();
    };

    const onStateChange = (): void => {
      if (pc.iceGatheringState === 'complete') {
        finish();
      }
    };

    const onCandidate = (ev: RTCPeerConnectionIceEvent): void => {
      if (!ev.candidate) {
        finish();
        return;
      }
      // Wait for at least one public srflx/relay candidate before starting the short
      // wrap-up grace timer; local LAN host candidates arrive in ~2ms and must not cut off STUN.
      if (graceTimer === null && isPublicIceCandidate(ev.candidate.candidate)) {
        graceTimer = window.setTimeout(finish, ICE_GRACE_AFTER_PUBLIC_CANDIDATE_MS);
      }
    };

    const hardTimer = window.setTimeout(finish, ICE_MAX_WAIT_MS);
    pc.addEventListener('icegatheringstatechange', onStateChange);
    pc.addEventListener('icecandidate', onCandidate);
  });
}

/**
 * Option B: Serverless WebRTC P2P DataChannel Transport.
 * Works on 100% static GitHub Pages with zero room server dependency and
 * mainland-China-accessible STUN servers so players without a proxy can connect directly.
 */
export class WebRtcP2PCoopTransport implements CoopTransport {
  public readonly channel = 'p2p' as const;
  private readonly callbacks: CoopTransportCallbacks;

  private pc: RTCPeerConnection | null = null;
  private dc: RTCDataChannel | null = null;
  private pingTimer: number | null = null;
  private disconnectGraceTimer: number | null = null;
  private connectTimeoutTimer: number | null = null;
  private lastPingSentAt = 0;
  private localName = '探索者';
  private remotePeerId: string | null = null;
  private remoteName = '队友';

  private state: CoopRoomState = {
    channel: 'p2p',
    status: 'disconnected',
    peerId: null,
    roomCode: null,
    role: null,
    members: [],
    voiceAttractsStalker: true,
    matchMode: 'coop',
    stalkerSeat: 'host',
    inMatch: false,
    pingMs: null,
    errorMessage: null,
    p2pStep: 'idle',
    p2pSignalToken: null,
  };

  constructor(callbacks: CoopTransportCallbacks) {
    this.callbacks = callbacks;
  }

  public getState(): CoopRoomState {
    return {
      ...this.state,
      members: this.state.members.map((m) => ({ ...m })),
    };
  }

  public async connect(): Promise<void> {
    if (typeof RTCPeerConnection === 'undefined') {
      const msg = '当前浏览器不支持免代理直连通道';
      this.updateState({ status: 'error', errorMessage: msg });
      this.callbacks.onError(msg);
      throw new Error(msg);
    }
    if (this.state.status === 'disconnected' || this.state.status === 'error') {
      this.updateState({ status: 'connected', errorMessage: null });
    }
  }

  public disconnect(): void {
    this.teardownConnection(false);
    this.updateState({
      status: 'disconnected',
      peerId: null,
      roomCode: null,
      role: null,
      members: [],
      inMatch: false,
      pingMs: null,
      errorMessage: null,
      p2pStep: 'idle',
      p2pSignalToken: null,
    });
  }

  public async createRoom(playerName: string, options: RoomOptions): Promise<void> {
    await this.connect();
    this.teardownConnection(false);

    const peerId = generatePeerId();
    const roomCode = generateVisualRoomCode();
    this.localName = playerName.trim().slice(0, 14) || '房主';
    this.remotePeerId = null;

    this.updateState({
      status: 'connecting',
      peerId,
      roomCode,
      role: 'host',
      members: [{ peerId, name: this.localName, role: 'host' }],
      voiceAttractsStalker: options.voiceAttractsStalker,
      matchMode: options.matchMode,
      stalkerSeat: options.stalkerSeat,
      inMatch: false,
      pingMs: null,
      errorMessage: null,
      p2pStep: 'gathering',
      p2pSignalToken: null,
    });

    try {
      const pc = this.createPeerConnection();
      const dc = pc.createDataChannel('hm-coop', { ordered: true });
      this.bindDataChannel(dc);

      const offer = await pc.createOffer();
      await pc.setLocalDescription(offer);
      await waitForIceGathering(pc);

      const localSdp = pc.localDescription?.sdp;
      if (!localSdp) {
        throw new Error('生成直连邀请口令失败，请重试');
      }

      const token = await encodeP2PSignalToken({
        kind: 'offer',
        sdp: localSdp,
        roomCode,
        name: this.localName,
        peerId,
        matchMode: options.matchMode,
        stalkerSeat: options.stalkerSeat,
        voiceAttractsStalker: options.voiceAttractsStalker,
      });

      this.updateState({
        status: 'connecting',
        p2pStep: 'host_waiting_answer',
        p2pSignalToken: token,
        errorMessage: null,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : '创建直连房间失败';
      this.teardownConnection(false);
      this.updateState({
        status: 'error',
        p2pStep: 'idle',
        p2pSignalToken: null,
        errorMessage: msg,
      });
      this.callbacks.onError(msg);
      throw err;
    }
  }

  public async joinRoom(offerTokenInput: string, playerName: string): Promise<void> {
    await this.connect();
    this.teardownConnection(false);

    let parsed;
    try {
      parsed = await decodeP2PSignalToken(offerTokenInput);
      if (parsed.kind !== 'offer') {
        throw new Error('请粘贴房主发来的「邀请口令」（以 HMO 开头）');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : '邀请口令无效';
      this.updateState({ status: 'error', errorMessage: msg, p2pStep: 'idle' });
      this.callbacks.onError(msg);
      throw err;
    }

    const peerId = generatePeerId();
    this.localName = playerName.trim().slice(0, 14) || '队友';
    this.remotePeerId = parsed.peerId;
    this.remoteName = parsed.name;

    this.updateState({
      status: 'connecting',
      peerId,
      roomCode: parsed.roomCode,
      role: 'guest',
      members: [
        { peerId: parsed.peerId, name: parsed.name, role: 'host' },
        { peerId, name: this.localName, role: 'guest' },
      ],
      voiceAttractsStalker: parsed.voiceAttractsStalker ?? true,
      matchMode: parsed.matchMode ?? 'coop',
      stalkerSeat: parsed.stalkerSeat ?? 'host',
      inMatch: false,
      pingMs: null,
      errorMessage: null,
      p2pStep: 'gathering',
      p2pSignalToken: null,
    });

    try {
      const pc = this.createPeerConnection();
      pc.ondatachannel = (event) => {
        this.bindDataChannel(event.channel);
      };

      await pc.setRemoteDescription({ type: 'offer', sdp: parsed.sdp });
      const answer = await pc.createAnswer();
      await pc.setLocalDescription(answer);
      await waitForIceGathering(pc);

      const localSdp = pc.localDescription?.sdp;
      if (!localSdp) {
        throw new Error('生成直连应答口令失败，请重试');
      }

      const answerToken = await encodeP2PSignalToken({
        kind: 'answer',
        sdp: localSdp,
        roomCode: parsed.roomCode,
        name: this.localName,
        peerId,
      });

      this.updateState({
        status: 'connecting',
        p2pStep: 'guest_waiting_connect',
        p2pSignalToken: answerToken,
        errorMessage: null,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : '解析邀请口令并生成应答失败';
      this.teardownConnection(false);
      this.updateState({
        status: 'error',
        p2pStep: 'idle',
        p2pSignalToken: null,
        errorMessage: msg,
      });
      this.callbacks.onError(msg);
      throw err;
    }
  }

  public async acceptP2PAnswer(answerTokenInput: string): Promise<void> {
    if (!this.pc || this.state.role !== 'host') {
      const msg = '请先创建直连房间生成邀请口令';
      this.updateState({ errorMessage: msg });
      this.callbacks.onError(msg);
      throw new Error(msg);
    }

    if (this.state.p2pStep === 'connected') {
      return;
    }

    // Prevent double-click / re-entry once the remote answer has already been applied
    if (this.state.p2pStep === 'host_connecting' || this.pc.signalingState === 'stable') {
      return;
    }

    if (this.pc.signalingState !== 'have-local-offer') {
      const msg = '当前直连握手已过期，请点击「取消」后重新生成邀请口令';
      this.updateState({ errorMessage: msg });
      this.callbacks.onError(msg);
      throw new Error(msg);
    }

    let parsed;
    try {
      parsed = await decodeP2PSignalToken(answerTokenInput);
      if (parsed.kind !== 'answer') {
        throw new Error('请粘贴好友发回的「应答口令」（以 HMA 开头）');
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : '应答口令无效，请让好友重新复制';
      this.updateState({ errorMessage: msg });
      this.callbacks.onError(msg);
      throw err;
    }

    this.remotePeerId = parsed.peerId;
    this.remoteName = parsed.name;
    this.updateState({ p2pStep: 'host_connecting', errorMessage: null });

    try {
      await this.pc.setRemoteDescription({ type: 'answer', sdp: parsed.sdp });
      this.startConnectTimeout();
    } catch {
      const msg = '应答口令与当前邀请不匹配或已失效，请双方点击取消后重新生成';
      this.updateState({ p2pStep: 'host_waiting_answer', errorMessage: msg });
      this.callbacks.onError(msg);
      throw new Error(msg);
    }
  }

  public leaveRoom(): void {
    if (this.dc && this.dc.readyState === 'open') {
      this.send({ type: 'peer_bye', reason: 'left' });
    }
    this.teardownConnection(false);
    this.updateState({
      status: 'connected',
      roomCode: null,
      role: null,
      members: [],
      inMatch: false,
      pingMs: null,
      errorMessage: null,
      p2pStep: 'idle',
      p2pSignalToken: null,
    });
  }

  public setRoomOptions(options: Partial<RoomOptions>): void {
    if (this.state.role !== 'host') return;
    const nextVoice =
      typeof options.voiceAttractsStalker === 'boolean'
        ? options.voiceAttractsStalker
        : this.state.voiceAttractsStalker;
    const nextMode = options.matchMode ?? this.state.matchMode;
    const nextSeat = options.stalkerSeat ?? this.state.stalkerSeat;

    this.updateState({
      voiceAttractsStalker: nextVoice,
      matchMode: nextMode,
      stalkerSeat: nextSeat,
    });

    this.send({
      type: 'room_options',
      voiceAttractsStalker: nextVoice,
      matchMode: nextMode,
      stalkerSeat: nextSeat,
    });
  }

  public startMatch(seed?: number, allowSolo = false): void {
    if (this.state.role !== 'host') {
      this.callbacks.onError('只有房主可以开始游戏');
      return;
    }
    if (this.state.members.length < 2 && !allowSolo) {
      this.callbacks.onError('请等待好友完成直连后再开始');
      return;
    }

    const finalSeed =
      typeof seed === 'number' && Number.isFinite(seed)
        ? Math.floor(Math.abs(seed)) % 2147483647
        : Math.floor(Math.random() * 1_000_000_000);

    const options: RoomOptions = {
      voiceAttractsStalker: this.state.voiceAttractsStalker,
      matchMode: this.state.matchMode,
      stalkerSeat: this.state.stalkerSeat,
    };

    this.send({
      type: 'match_start',
      seed: finalSeed,
      ...options,
      members: this.state.members,
    });

    this.updateState({ inMatch: true, errorMessage: null });
    this.callbacks.onMatchStart(finalSeed, options, this.getState().members);
  }

  public returnToLobby(): void {
    if (this.state.role !== 'host') return;
    this.updateState({ inMatch: false });
    this.send({ type: 'returned_to_lobby', members: this.state.members });
    this.callbacks.onReturnedToLobby();
  }

  public sendPlayerPose(pose: PlayerPosePayload): void {
    this.send({ type: 'player_pose', payload: pose });
  }

  public sendWorldTick(tick: HostWorldTickPayload): void {
    this.send({ type: 'world_state', payload: tick });
  }

  public sendGameEvent(event: GameEventPayload): void {
    this.send({ type: 'game_event', payload: event });
  }

  public sendRtcSignal(signal: RtcSignalPayload): void {
    this.send({ type: 'rtc_signal', payload: signal });
  }

  private createPeerConnection(): RTCPeerConnection {
    const pc = new RTCPeerConnection({ iceServers: SHARED_ICE_SERVERS });
    this.pc = pc;

    const handleConnChange = (): void => {
      if (this.pc !== pc) return;
      const conn = pc.connectionState;
      const ice = pc.iceConnectionState;
      if (conn === 'connected' || ice === 'connected' || ice === 'completed') {
        this.clearConnectTimeout();
        if (this.disconnectGraceTimer !== null) {
          window.clearTimeout(this.disconnectGraceTimer);
          this.disconnectGraceTimer = null;
        }
      } else if (conn === 'disconnected' || ice === 'disconnected') {
        if (this.state.p2pStep === 'connected' && this.disconnectGraceTimer === null) {
          this.disconnectGraceTimer = window.setTimeout(() => {
            this.disconnectGraceTimer = null;
            if (this.pc === pc) {
              const curConn = pc.connectionState;
              const curIce = pc.iceConnectionState;
              const recovered =
                curConn === 'connected' || curIce === 'connected' || curIce === 'completed';
              if (!recovered) {
                this.handlePeerDropped('timeout');
              }
            }
          }, 4500);
        }
      } else if (conn === 'failed' || ice === 'failed' || conn === 'closed') {
        this.clearConnectTimeout();
        if (this.state.p2pStep === 'connected') {
          this.handlePeerDropped('connection_failed');
        } else if (conn === 'failed' || ice === 'failed') {
          const msg =
            '直连穿透受限（双方可能处于手机流量或严格 NAT 网络），建议切回「通道 A · 房间码服务器」或双方连 Wi-Fi 后重试';
          this.teardownConnection(false);
          this.updateState({
            status: 'error',
            p2pStep: 'idle',
            p2pSignalToken: null,
            errorMessage: msg,
          });
          this.callbacks.onError(msg);
        }
      }
    };

    pc.onconnectionstatechange = handleConnChange;
    pc.oniceconnectionstatechange = handleConnChange;

    return pc;
  }

  private startConnectTimeout(): void {
    this.clearConnectTimeout();
    this.connectTimeoutTimer = window.setTimeout(() => {
      this.connectTimeoutTimer = null;
      if (this.state.p2pStep === 'host_connecting') {
        const msg =
          '直连穿透超时（双方可能处于手机流量或严格 NAT 网络），建议切回「通道 A · 房间码服务器」或双方连 Wi-Fi 后重试';
        this.teardownConnection(false);
        this.updateState({
          status: 'error',
          p2pStep: 'idle',
          p2pSignalToken: null,
          errorMessage: msg,
        });
        this.callbacks.onError(msg);
      }
    }, P2P_CONNECT_TIMEOUT_MS);
  }

  private clearConnectTimeout(): void {
    if (this.connectTimeoutTimer !== null) {
      window.clearTimeout(this.connectTimeoutTimer);
      this.connectTimeoutTimer = null;
    }
  }

  private bindDataChannel(dc: RTCDataChannel): void {
    this.dc = dc;

    dc.onopen = () => {
      this.clearConnectTimeout();
      this.send({
        type: 'p2p_hello',
        peerId: this.state.peerId,
        name: this.localName,
        role: this.state.role,
        roomCode: this.state.roomCode,
        voiceAttractsStalker: this.state.voiceAttractsStalker,
        matchMode: this.state.matchMode,
        stalkerSeat: this.state.stalkerSeat,
      });
      this.startPingLoop();
    };

    dc.onmessage = (event) => {
      this.handleRawMessage(String(event.data));
    };

    dc.onclose = () => {
      if (this.state.p2pStep === 'connected') {
        this.handlePeerDropped('channel_closed');
      }
    };

    dc.onerror = () => {
      // Handled via close/connectionstatechange
    };
  }

  private handlePeerDropped(reason: string): void {
    const lostPeerId = this.remotePeerId ?? 'peer';
    const wasInRoom = this.state.status === 'in_room';
    const wasGuest = this.state.role === 'guest';
    this.teardownConnection(false);

    if (wasInRoom) {
      const localMember: RoomMember | null = this.state.peerId
        ? { peerId: this.state.peerId, name: this.localName, role: 'host' }
        : null;
      this.updateState({
        status: 'connected',
        roomCode: null,
        role: null,
        members: localMember ? [] : [],
        inMatch: false,
        pingMs: null,
        p2pStep: 'idle',
        p2pSignalToken: null,
      });
      this.callbacks.onPeerLeft(lostPeerId, reason, wasGuest);
    }
  }

  private teardownConnection(notify = false): void {
    this.stopPingLoop();
    this.clearConnectTimeout();
    if (this.disconnectGraceTimer !== null) {
      window.clearTimeout(this.disconnectGraceTimer);
      this.disconnectGraceTimer = null;
    }
    if (this.dc) {
      const ch = this.dc;
      this.dc = null;
      ch.onopen = null;
      ch.onmessage = null;
      ch.onclose = null;
      ch.onerror = null;
      try {
        if (notify && ch.readyState === 'open') {
          ch.send(JSON.stringify({ type: 'peer_bye', reason: 'left' }));
        }
        ch.close();
      } catch {
        // Ignore
      }
    }
    if (this.pc) {
      const peerConn = this.pc;
      this.pc = null;
      peerConn.onconnectionstatechange = null;
      peerConn.oniceconnectionstatechange = null;
      peerConn.ondatachannel = null;
      try {
        peerConn.close();
      } catch {
        // Ignore
      }
    }
  }

  private send(data: Record<string, unknown>): void {
    if (!this.dc || this.dc.readyState !== 'open') return;
    try {
      this.dc.send(JSON.stringify(data));
    } catch {
      // Ignore send errors on closing channel
    }
  }

  private startPingLoop(): void {
    this.stopPingLoop();
    const doPing = (): void => {
      if (!this.dc || this.dc.readyState !== 'open') return;
      this.lastPingSentAt = performance.now();
      this.send({ type: 'ping', ts: Date.now() });
    };
    doPing();
    this.pingTimer = window.setInterval(doPing, PING_INTERVAL_MS);
  }

  private stopPingLoop(): void {
    if (this.pingTimer !== null) {
      window.clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }

  private updateState(patch: Partial<CoopRoomState>): void {
    this.state = {
      ...this.state,
      ...patch,
    };
    this.callbacks.onStateChange(this.getState());
  }

  private handleRawMessage(raw: string): void {
    let msg: Record<string, unknown>;
    try {
      msg = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return;
    }

    const type = typeof msg.type === 'string' ? msg.type : '';
    const fromPeerId = this.remotePeerId ?? String(msg.peerId ?? 'peer');

    switch (type) {
      case 'ping': {
        this.send({ type: 'pong', ts: typeof msg.ts === 'number' ? msg.ts : Date.now() });
        return;
      }

      case 'pong': {
        if (this.lastPingSentAt > 0) {
          const rtt = Math.round(performance.now() - this.lastPingSentAt);
          this.updateState({ pingMs: Math.max(1, rtt) });
        }
        return;
      }

      case 'p2p_hello': {
        const remoteId = String(msg.peerId ?? this.remotePeerId ?? generatePeerId());
        const remoteName = String(msg.name ?? this.remoteName ?? '队友');
        this.remotePeerId = remoteId;
        this.remoteName = remoteName;

        const myId = this.state.peerId ?? generatePeerId();
        const isHost = this.state.role === 'host';
        const members: RoomMember[] = isHost
          ? [
              { peerId: myId, name: this.localName, role: 'host' },
              { peerId: remoteId, name: remoteName, role: 'guest' },
            ]
          : [
              { peerId: remoteId, name: remoteName, role: 'host' },
              { peerId: myId, name: this.localName, role: 'guest' },
            ];

        const patch: Partial<CoopRoomState> = {
          status: 'in_room',
          peerId: myId,
          members,
          p2pStep: 'connected',
          p2pSignalToken: null,
          errorMessage: null,
        };
        if (!isHost) {
          if (typeof msg.roomCode === 'string' && msg.roomCode) {
            patch.roomCode = msg.roomCode;
          }
          if (typeof msg.voiceAttractsStalker === 'boolean') {
            patch.voiceAttractsStalker = msg.voiceAttractsStalker;
          }
          if (msg.matchMode === 'coop' || msg.matchMode === 'versus') {
            patch.matchMode = msg.matchMode;
          }
          if (msg.stalkerSeat === 'host' || msg.stalkerSeat === 'guest') {
            patch.stalkerSeat = msg.stalkerSeat;
          }
        }
        const alreadyConnected = this.state.p2pStep === 'connected';
        this.updateState(patch);

        if (isHost && !alreadyConnected) {
          this.callbacks.onPeerJoined(
            { peerId: remoteId, name: remoteName, role: 'guest' },
            members,
          );
        }
        return;
      }

      case 'peer_bye': {
        this.handlePeerDropped(String(msg.reason ?? 'left'));
        return;
      }

      case 'room_options': {
        const patch: Partial<CoopRoomState> = {};
        if (typeof msg.voiceAttractsStalker === 'boolean') {
          patch.voiceAttractsStalker = msg.voiceAttractsStalker;
        }
        if (msg.matchMode === 'coop' || msg.matchMode === 'versus') {
          patch.matchMode = msg.matchMode;
        }
        if (msg.stalkerSeat === 'host' || msg.stalkerSeat === 'guest') {
          patch.stalkerSeat = msg.stalkerSeat;
        }
        this.updateState(patch);
        return;
      }

      case 'match_start': {
        const seed = typeof msg.seed === 'number' ? msg.seed : Date.now() % 1_000_000;
        const options: RoomOptions = {
          voiceAttractsStalker: Boolean(
            msg.voiceAttractsStalker ?? this.state.voiceAttractsStalker,
          ),
          matchMode:
            msg.matchMode === 'versus' || msg.matchMode === 'coop'
              ? msg.matchMode
              : this.state.matchMode,
          stalkerSeat:
            msg.stalkerSeat === 'host' || msg.stalkerSeat === 'guest'
              ? msg.stalkerSeat
              : this.state.stalkerSeat,
        };
        const members = Array.isArray(msg.members)
          ? (msg.members as RoomMember[])
          : this.state.members;
        this.updateState({
          inMatch: true,
          voiceAttractsStalker: options.voiceAttractsStalker,
          matchMode: options.matchMode,
          stalkerSeat: options.stalkerSeat,
          members,
          errorMessage: null,
        });
        this.callbacks.onMatchStart(seed, options, members);
        return;
      }

      case 'returned_to_lobby': {
        const members = Array.isArray(msg.members)
          ? (msg.members as RoomMember[])
          : this.state.members;
        this.updateState({ inMatch: false, members });
        this.callbacks.onReturnedToLobby();
        return;
      }

      case 'player_pose': {
        if (msg.payload) {
          this.callbacks.onPlayerPose(fromPeerId, msg.payload as PlayerPosePayload);
        }
        return;
      }

      case 'world_state': {
        if (msg.payload) {
          this.callbacks.onWorldTick(fromPeerId, msg.payload as HostWorldTickPayload);
        }
        return;
      }

      case 'game_event': {
        if (msg.payload) {
          this.callbacks.onGameEvent(fromPeerId, msg.payload as GameEventPayload);
        }
        return;
      }

      case 'rtc_signal': {
        if (msg.payload) {
          this.callbacks.onRtcSignal(fromPeerId, msg.payload as RtcSignalPayload);
        }
        return;
      }
    }
  }
}
