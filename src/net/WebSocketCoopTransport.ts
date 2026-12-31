import type { MultiplayerMatchMode, WsDirectUpgradeState } from '../core/types.ts';
import { SHARED_ICE_SERVERS } from './iceServers.ts';
import type {
  CoopRoomState,
  CoopTransport,
  CoopTransportCallbacks,
  GameEventPayload,
  HostWorldTickPayload,
  PlayerPosePayload,
  RoomMember,
  RoomOptions,
  RoomRole,
  RtcSignalPayload,
} from './protocol.ts';

const DEFAULT_CLOUD_RUN_WS = 'wss://hollow-manor-866372976241.asia-southeast1.run.app/ws';
const CONNECT_TIMEOUT_MS = 6500;
const PING_INTERVAL_MS = 10_000;
const DIRECT_PING_INTERVAL_MS = 5_000;
const DIRECT_UPGRADE_TIMEOUT_MS = 12_000;
const DIRECT_DISCONNECT_GRACE_MS = 5_000;
const DIRECT_POSE_BACKPRESSURE_BYTES = 65_536;

export type WsDirectUpgradeSignal =
  | { _dcUpgrade: true; dcSignalType: 'hello'; peerId: string }
  | { _dcUpgrade: true; dcSignalType: 'offer'; sdp: RTCSessionDescriptionInit }
  | { _dcUpgrade: true; dcSignalType: 'answer'; sdp: RTCSessionDescriptionInit }
  | { _dcUpgrade: true; dcSignalType: 'ice'; candidate: RTCIceCandidateInit };

/**
 * Identifies internal Option-A -> Direct P2P DataChannel upgrade packets carried over
 * the existing `rtc_signal` relay so they never collide with SpatialVoiceChat signaling.
 */
export function isWsDirectUpgradeSignal(payload: unknown): payload is WsDirectUpgradeSignal {
  if (!payload || typeof payload !== 'object') return false;
  const obj = payload as Record<string, unknown>;
  if (obj._dcUpgrade !== true) return false;
  const kind = obj.dcSignalType;
  return kind === 'hello' || kind === 'offer' || kind === 'answer' || kind === 'ice';
}

export function resolveDefaultWebSocketUrl(): string {
  if (typeof window === 'undefined') {
    return 'ws://127.0.0.1:8080/ws';
  }
  const params = new URLSearchParams(window.location.search);
  const custom = params.get('ws');
  if (custom && (custom.startsWith('ws://') || custom.startsWith('wss://'))) {
    return custom;
  }

  const host = window.location.hostname;
  if (host.endsWith('.github.io')) {
    return DEFAULT_CLOUD_RUN_WS;
  }

  const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  // During local Vite dev (5173) or vite preview (4173), point to local server.mjs (8080) unless same port
  if (
    (host === '127.0.0.1' || host === 'localhost') &&
    (window.location.port === '5173' || window.location.port === '4173')
  ) {
    return `ws://${host}:8080/ws`;
  }
  return `${proto}//${window.location.host}/ws`;
}

export class WebSocketCoopTransport implements CoopTransport {
  public readonly channel = 'ws' as const;
  private readonly url: string;
  private readonly callbacks: CoopTransportCallbacks;
  private ws: WebSocket | null = null;
  private connectPromise: Promise<void> | null = null;
  private pingTimer: number | null = null;
  private lastPingSentAt = 0;

  // Automatic WebRTC P2P DataChannel upgrade state (bypasses Cloud Run 300s WS timeout)
  private directPc: RTCPeerConnection | null = null;
  private directDc: RTCDataChannel | null = null;
  private directActive = false;
  private directOfferSent = false;
  private directRetried = false;
  private directPendingIce: RTCIceCandidateInit[] = [];
  private directUpgradeTimer: number | null = null;
  private directDisconnectGraceTimer: number | null = null;

  private state: CoopRoomState = {
    channel: 'ws',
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
    wsDirectState: 'idle',
  };

  constructor(callbacks: CoopTransportCallbacks, url?: string) {
    this.callbacks = callbacks;
    this.url = url ?? resolveDefaultWebSocketUrl();
  }

  public getState(): CoopRoomState {
    return {
      ...this.state,
      members: this.state.members.map((m) => ({ ...m })),
    };
  }

  public async connect(): Promise<void> {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      return;
    }
    if (this.connectPromise) {
      return this.connectPromise;
    }

    this.updateState({ status: 'connecting', errorMessage: null });

    this.connectPromise = new Promise<void>((resolve, reject) => {
      let settled = false;
      const ws = new WebSocket(this.url);
      this.ws = ws;

      const timeoutId = window.setTimeout(() => {
        if (settled || this.ws !== ws) return;
        settled = true;
        this.connectPromise = null;
        this.ws = null;
        try {
          ws.close();
        } catch {
          // Ignore
        }
        const msg = '连接联机房间服务器超时';
        this.updateState({ status: 'error', errorMessage: msg, wsDirectState: 'idle' });
        this.callbacks.onError(msg);
        reject(new Error(msg));
      }, CONNECT_TIMEOUT_MS);

      ws.addEventListener('open', () => {
        if (settled || this.ws !== ws) return;
        settled = true;
        window.clearTimeout(timeoutId);
        this.connectPromise = null;
        this.updateState({ status: 'connected', errorMessage: null });
        this.startPingLoop();
        resolve();
      });

      ws.addEventListener('message', (event) => {
        if (this.ws !== ws) return;
        this.handleRawMessage(String(event.data));
      });

      ws.addEventListener('error', () => {
        if (this.ws !== ws) return;
        if (!settled) {
          settled = true;
          window.clearTimeout(timeoutId);
          this.connectPromise = null;
          this.ws = null;
          const msg = '无法连接到联机房间服务器';
          this.updateState({ status: 'error', errorMessage: msg, wsDirectState: 'idle' });
          this.callbacks.onError(msg);
          reject(new Error(msg));
        }
      });

      ws.addEventListener('close', () => {
        window.clearTimeout(timeoutId);
        if (this.ws !== ws) return;
        this.ws = null;
        this.connectPromise = null;

        if (!settled) {
          settled = true;
          this.stopPingLoop();
          const msg = '与联机服务器的连接已关闭';
          this.updateState({ status: 'error', errorMessage: msg, wsDirectState: 'idle' });
          reject(new Error(msg));
          return;
        }

        // If direct P2P DataChannel is open, Cloud Run's 300s WS timeout is harmless:
        // keep the room, ongoing match, rematches & voice signaling running over P2P!
        if (this.isDirectOpen()) {
          return;
        }

        this.stopPingLoop();
        this.teardownDirect(false);

        const wasInRoom = this.state.roomCode !== null;
        const hadOtherPeer = this.state.members.length > 1;
        const otherPeer = this.state.members.find((m) => m.peerId !== this.state.peerId);
        this.updateState({
          status: 'disconnected',
          peerId: null,
          roomCode: null,
          role: null,
          members: [],
          inMatch: false,
          pingMs: null,
          wsDirectState: 'idle',
        });

        if (wasInRoom && hadOtherPeer && otherPeer) {
          this.callbacks.onPeerLeft(otherPeer.peerId, 'connection_closed', false);
        }
      });
    });

    return this.connectPromise;
  }

  public disconnect(): void {
    this.stopPingLoop();
    this.teardownDirect(false);
    if (this.ws) {
      const sock = this.ws;
      this.ws = null;
      try {
        sock.close(1000, 'client_disconnect');
      } catch {
        // Ignore
      }
    }
    this.connectPromise = null;
    this.updateState({
      status: 'disconnected',
      peerId: null,
      roomCode: null,
      role: null,
      members: [],
      inMatch: false,
      pingMs: null,
      errorMessage: null,
      wsDirectState: 'idle',
    });
  }

  public async createRoom(playerName: string, options: RoomOptions): Promise<void> {
    this.teardownDirect(false);
    await this.connect();
    this.sendWs({
      type: 'create_room',
      name: playerName,
      voiceAttractsStalker: options.voiceAttractsStalker,
      matchMode: options.matchMode,
      stalkerSeat: options.stalkerSeat,
    });
  }

  public async joinRoom(code: string, playerName: string): Promise<void> {
    this.teardownDirect(false);
    await this.connect();
    this.sendWs({
      type: 'join_room',
      code: code.trim().toUpperCase(),
      name: playerName,
    });
  }

  public leaveRoom(): void {
    if (this.isDirectOpen()) {
      this.sendDirect({ type: 'dc_peer_bye', reason: 'left' });
    }
    this.teardownDirect(false);

    const wsOpen = Boolean(this.ws && this.ws.readyState === WebSocket.OPEN);
    if (wsOpen) {
      this.sendWs({ type: 'leave_room' });
      this.startPingLoop();
    } else {
      this.stopPingLoop();
    }
    this.updateState({
      status: wsOpen ? 'connected' : 'disconnected',
      roomCode: null,
      role: null,
      members: [],
      inMatch: false,
      pingMs: wsOpen ? this.state.pingMs : null,
      wsDirectState: 'idle',
    });
  }

  public setRoomOptions(options: Partial<RoomOptions>): void {
    if (this.isDirectOpen()) {
      if (this.state.role !== 'host') {
        this.callbacks.onError('只有房主可以修改房间设置');
        return;
      }
      const nextVoice =
        typeof options.voiceAttractsStalker === 'boolean'
          ? options.voiceAttractsStalker
          : this.state.voiceAttractsStalker;
      const nextMode =
        options.matchMode === 'coop' || options.matchMode === 'versus'
          ? options.matchMode
          : this.state.matchMode;
      const nextSeat =
        options.stalkerSeat === 'host' || options.stalkerSeat === 'guest'
          ? options.stalkerSeat
          : this.state.stalkerSeat;

      this.updateState({
        voiceAttractsStalker: nextVoice,
        matchMode: nextMode,
        stalkerSeat: nextSeat,
      });
      this.sendDirect({
        type: 'room_options',
        voiceAttractsStalker: nextVoice,
        matchMode: nextMode,
        stalkerSeat: nextSeat,
      });
      return;
    }

    const payload: Record<string, unknown> = { type: 'set_room_options' };
    if (typeof options.voiceAttractsStalker === 'boolean') {
      payload.voiceAttractsStalker = options.voiceAttractsStalker;
    }
    if (options.matchMode === 'coop' || options.matchMode === 'versus') {
      payload.matchMode = options.matchMode;
    }
    if (options.stalkerSeat === 'host' || options.stalkerSeat === 'guest') {
      payload.stalkerSeat = options.stalkerSeat;
    }
    this.sendWs(payload);
  }

  public startMatch(seed?: number, allowSolo = false): void {
    if (this.isDirectOpen()) {
      if (this.state.role !== 'host') {
        this.callbacks.onError('只有房主可以开始游戏');
        return;
      }
      if (this.state.members.length < 2 && !allowSolo) {
        this.callbacks.onError('请等待好友加入房间后再开始');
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
      const members = this.getState().members;
      this.sendDirect({
        type: 'match_start',
        seed: finalSeed,
        ...options,
        members,
      });
      this.updateState({ inMatch: true, errorMessage: null });
      this.callbacks.onMatchStart(finalSeed, options, members);
      return;
    }

    this.sendWs({
      type: 'start_match',
      seed,
      allowSolo,
    });
  }

  public returnToLobby(): void {
    if (this.isDirectOpen()) {
      if (this.state.role !== 'host') {
        this.callbacks.onError('只有房主可以返回房间大厅');
        return;
      }
      this.updateState({ inMatch: false });
      this.sendDirect({ type: 'returned_to_lobby', members: this.getState().members });
      this.callbacks.onReturnedToLobby();
      return;
    }

    this.sendWs({ type: 'return_to_lobby' });
  }

  public sendPlayerPose(pose: PlayerPosePayload): void {
    if (this.isDirectOpen()) {
      if (this.directDc && this.directDc.bufferedAmount > DIRECT_POSE_BACKPRESSURE_BYTES) {
        return;
      }
      this.sendDirect({ type: 'player_pose', fromPeerId: this.state.peerId, payload: pose });
      return;
    }
    this.sendWs({ type: 'player_pose', payload: pose });
  }

  public sendWorldTick(tick: HostWorldTickPayload): void {
    if (this.isDirectOpen()) {
      if (this.directDc && this.directDc.bufferedAmount > DIRECT_POSE_BACKPRESSURE_BYTES) {
        return;
      }
      this.sendDirect({ type: 'world_state', fromPeerId: this.state.peerId, payload: tick });
      return;
    }
    this.sendWs({ type: 'world_state', payload: tick });
  }

  public sendGameEvent(event: GameEventPayload): void {
    if (this.isDirectOpen()) {
      this.sendDirect({ type: 'game_event', fromPeerId: this.state.peerId, payload: event });
      return;
    }
    this.sendWs({ type: 'game_event', payload: event });
  }

  public sendRtcSignal(signal: RtcSignalPayload): void {
    if (this.isDirectOpen()) {
      this.sendDirect({ type: 'rtc_signal', fromPeerId: this.state.peerId, payload: signal });
      return;
    }
    this.sendWs({ type: 'rtc_signal', payload: signal });
  }

  private isDirectOpen(): boolean {
    return Boolean(this.directActive && this.directDc && this.directDc.readyState === 'open');
  }

  private getRemotePeerId(): string | null {
    return this.state.members.find((m) => m.peerId !== this.state.peerId)?.peerId ?? null;
  }

  private sendWs(data: Record<string, unknown>): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    try {
      this.ws.send(JSON.stringify(data));
    } catch {
      // Ignore closed socket writes
    }
  }

  private sendDirect(data: Record<string, unknown>): void {
    if (!this.directDc || this.directDc.readyState !== 'open') return;
    try {
      this.directDc.send(JSON.stringify(data));
    } catch {
      // Ignore closing channel writes
    }
  }

  private sendDirectUpgradeSignal(signal: WsDirectUpgradeSignal): void {
    this.sendWs({ type: 'rtc_signal', payload: signal });
  }

  private startPingLoop(): void {
    this.stopPingLoop();
    const useDirect = this.isDirectOpen();
    const intervalMs = useDirect ? DIRECT_PING_INTERVAL_MS : PING_INTERVAL_MS;

    const doPing = (): void => {
      if (this.isDirectOpen()) {
        this.lastPingSentAt = performance.now();
        this.sendDirect({ type: 'dc_ping', ts: Date.now() });
        return;
      }
      if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
      this.lastPingSentAt = performance.now();
      this.sendWs({ type: 'ping', ts: Date.now() });
    };

    doPing();
    this.pingTimer = window.setInterval(doPing, intervalMs);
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

  private parseMatchMode(raw: unknown): MultiplayerMatchMode {
    return raw === 'versus' ? 'versus' : 'coop';
  }

  private parseSeat(raw: unknown): RoomRole {
    return raw === 'guest' ? 'guest' : 'host';
  }

  // ============================================================================
  // Automatic Option-A -> Direct P2P DataChannel Upgrade (Trickle ICE over /ws)
  // ============================================================================

  private maybeStartDirectUpgrade(): void {
    if (typeof window === 'undefined' || typeof RTCPeerConnection === 'undefined') return;
    if (this.state.status !== 'in_room' || this.state.members.length < 2) return;
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    if (this.isDirectOpen() || this.directPc) return;

    const role = this.state.role;
    if (role !== 'host' && role !== 'guest') return;

    this.directRetried = false;
    this.directOfferSent = false;
    this.directPendingIce = [];
    this.setDirectUpgradeState('upgrading');
    this.scheduleDirectUpgradeTimeout();

    if (role === 'host') {
      void this.initiateDirectOffer(false);
    } else {
      this.ensureDirectPeerConnection();
      this.sendDirectUpgradeSignal({
        _dcUpgrade: true,
        dcSignalType: 'hello',
        peerId: this.state.peerId ?? 'guest',
      });
    }
  }

  private setDirectUpgradeState(next: WsDirectUpgradeState): void {
    if (this.state.wsDirectState === next) return;
    this.updateState({ wsDirectState: next });
  }

  private scheduleDirectUpgradeTimeout(): void {
    if (this.directUpgradeTimer !== null) {
      window.clearTimeout(this.directUpgradeTimer);
      this.directUpgradeTimer = null;
    }
    this.directUpgradeTimer = window.setTimeout(() => {
      this.directUpgradeTimer = null;
      if (!this.isDirectOpen() && this.state.status === 'in_room') {
        this.teardownDirect(false);
        this.setDirectUpgradeState('relay_only');
      }
    }, DIRECT_UPGRADE_TIMEOUT_MS);
  }

  private ensureDirectPeerConnection(): RTCPeerConnection | null {
    if (typeof RTCPeerConnection === 'undefined') return null;
    if (this.directPc) return this.directPc;

    const pc = new RTCPeerConnection({ iceServers: SHARED_ICE_SERVERS });
    this.directPc = pc;

    pc.onicecandidate = (ev) => {
      if (this.directPc !== pc || !ev.candidate) return;
      if (this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.sendDirectUpgradeSignal({
          _dcUpgrade: true,
          dcSignalType: 'ice',
          candidate: ev.candidate.toJSON(),
        });
      }
    };

    pc.ondatachannel = (ev) => {
      if (this.directPc !== pc) return;
      this.bindDirectDataChannel(ev.channel);
    };

    const handleConnChange = (): void => {
      if (this.directPc !== pc) return;
      const conn = pc.connectionState;
      const ice = pc.iceConnectionState;

      if (conn === 'connected' || ice === 'connected' || ice === 'completed') {
        if (this.directDisconnectGraceTimer !== null) {
          window.clearTimeout(this.directDisconnectGraceTimer);
          this.directDisconnectGraceTimer = null;
        }
        return;
      }

      if (conn === 'disconnected' || ice === 'disconnected') {
        if (this.directActive && this.directDisconnectGraceTimer === null) {
          this.directDisconnectGraceTimer = window.setTimeout(() => {
            this.directDisconnectGraceTimer = null;
            if (this.directPc === pc) {
              const curConn = pc.connectionState;
              const curIce = pc.iceConnectionState;
              const recovered =
                curConn === 'connected' || curIce === 'connected' || curIce === 'completed';
              if (!recovered) {
                this.handleDirectDropped('timeout');
              }
            }
          }, DIRECT_DISCONNECT_GRACE_MS);
        }
        return;
      }

      if (conn === 'failed' || ice === 'failed') {
        if (this.directActive) {
          this.handleDirectDropped('connection_failed');
          return;
        }
        // Before direct channel opens: retry once with ICE restart on host if WS is open, else stay on WS relay
        if (
          this.state.role === 'host' &&
          !this.directRetried &&
          this.ws &&
          this.ws.readyState === WebSocket.OPEN
        ) {
          this.directRetried = true;
          void this.initiateDirectOffer(true);
          return;
        }
        this.teardownDirect(false);
        if (this.state.status === 'in_room') {
          this.setDirectUpgradeState('relay_only');
        }
      }
    };

    pc.onconnectionstatechange = handleConnChange;
    pc.oniceconnectionstatechange = handleConnChange;
    return pc;
  }

  private bindDirectDataChannel(dc: RTCDataChannel): void {
    if (this.directDc && this.directDc !== dc) {
      try {
        this.directDc.onopen = null;
        this.directDc.onmessage = null;
        this.directDc.onclose = null;
        this.directDc.onerror = null;
        this.directDc.close();
      } catch {
        // Ignore
      }
    }
    this.directDc = dc;

    dc.onopen = () => {
      if (this.directDc !== dc) return;
      if (this.directUpgradeTimer !== null) {
        window.clearTimeout(this.directUpgradeTimer);
        this.directUpgradeTimer = null;
      }
      if (this.directDisconnectGraceTimer !== null) {
        window.clearTimeout(this.directDisconnectGraceTimer);
        this.directDisconnectGraceTimer = null;
      }
      this.directActive = true;
      this.setDirectUpgradeState('direct');
      this.startPingLoop();
    };

    dc.onmessage = (ev) => {
      if (this.directDc !== dc) return;
      this.handleDirectMessage(String(ev.data));
    };

    dc.onclose = () => {
      if (this.directDc !== dc) return;
      if (this.directActive) {
        this.handleDirectDropped('channel_closed');
      }
    };

    dc.onerror = () => {
      // Handled via onclose / connectionstatechange
    };
  }

  private async initiateDirectOffer(iceRestart: boolean): Promise<void> {
    const pc = this.ensureDirectPeerConnection();
    if (!pc) return;
    if (!iceRestart && this.directOfferSent) return;

    try {
      if (!this.directDc) {
        const dc = pc.createDataChannel('hm-ws-direct', { ordered: true });
        this.bindDirectDataChannel(dc);
      }
      this.directOfferSent = true;
      const offer = await pc.createOffer(iceRestart ? { iceRestart: true } : undefined);
      if (this.directPc !== pc) return;
      await pc.setLocalDescription(offer);
      if (pc.localDescription && this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.sendDirectUpgradeSignal({
          _dcUpgrade: true,
          dcSignalType: 'offer',
          sdp: pc.localDescription.toJSON(),
        });
      }
    } catch {
      this.teardownDirect(false);
      if (this.state.status === 'in_room') {
        this.setDirectUpgradeState('relay_only');
      }
    }
  }

  private async handleDirectUpgradeSignal(signal: WsDirectUpgradeSignal): Promise<void> {
    if (typeof RTCPeerConnection === 'undefined') return;
    if (this.state.status !== 'in_room') return;

    try {
      if (signal.dcSignalType === 'hello') {
        if (this.state.role === 'host' && !this.isDirectOpen() && !this.directOfferSent) {
          this.setDirectUpgradeState('upgrading');
          this.scheduleDirectUpgradeTimeout();
          await this.initiateDirectOffer(false);
        }
        return;
      }

      if (signal.dcSignalType === 'offer') {
        if (this.state.role !== 'guest') return;
        const pc = this.ensureDirectPeerConnection();
        if (!pc) return;
        if (this.state.wsDirectState === 'idle') {
          this.setDirectUpgradeState('upgrading');
          this.scheduleDirectUpgradeTimeout();
        }
        await pc.setRemoteDescription(signal.sdp);
        await this.flushDirectPendingIce();
        const answer = await pc.createAnswer();
        if (this.directPc !== pc) return;
        await pc.setLocalDescription(answer);
        if (pc.localDescription && this.ws && this.ws.readyState === WebSocket.OPEN) {
          this.sendDirectUpgradeSignal({
            _dcUpgrade: true,
            dcSignalType: 'answer',
            sdp: pc.localDescription.toJSON(),
          });
        }
        return;
      }

      if (signal.dcSignalType === 'answer') {
        if (this.state.role !== 'host' || !this.directPc) return;
        if (this.directPc.signalingState !== 'have-local-offer') return;
        await this.directPc.setRemoteDescription(signal.sdp);
        await this.flushDirectPendingIce();
        return;
      }

      if (signal.dcSignalType === 'ice') {
        if (!this.directPc || !this.directPc.remoteDescription) {
          this.directPendingIce.push(signal.candidate);
        } else {
          try {
            await this.directPc.addIceCandidate(signal.candidate);
          } catch {
            // Non-fatal candidate race
          }
        }
      }
    } catch {
      // Never disturb active WS room on direct upgrade race
    }
  }

  private async flushDirectPendingIce(): Promise<void> {
    if (!this.directPc || !this.directPc.remoteDescription) return;
    const queue = this.directPendingIce.splice(0);
    for (const candidate of queue) {
      try {
        await this.directPc.addIceCandidate(candidate);
      } catch {
        // Ignore stale candidate
      }
    }
  }

  private handleDirectDropped(reason: string): void {
    const lostPeerId = this.getRemotePeerId() ?? 'peer';
    const wasInRoom = this.state.status === 'in_room' && this.state.roomCode !== null;
    const wsOpen = Boolean(this.ws && this.ws.readyState === WebSocket.OPEN);

    this.teardownDirect(false);

    if (wsOpen && wasInRoom) {
      // WS signaling socket is still open (before 300s timeout): seamlessly fall back to WS relay
      this.setDirectUpgradeState('relay_only');
      this.startPingLoop();
      return;
    }

    // Both WS and direct P2P are gone: teammate has truly disconnected
    this.stopPingLoop();
    if (wasInRoom) {
      this.updateState({
        status: 'disconnected',
        peerId: null,
        roomCode: null,
        role: null,
        members: [],
        inMatch: false,
        pingMs: null,
        wsDirectState: 'idle',
      });
      this.callbacks.onPeerLeft(lostPeerId, reason, false);
    }
  }

  private handleDirectPeerBye(reason: string): void {
    const lostPeerId = this.getRemotePeerId() ?? 'peer';
    const wasGuest = this.state.role === 'guest';
    const wsOpen = Boolean(this.ws && this.ws.readyState === WebSocket.OPEN);

    this.teardownDirect(false);

    if (wsOpen) {
      // Keep the WS room open so another friend can still join the same 4-digit room code
      const localMember = this.state.members.find((m) => m.peerId === this.state.peerId);
      const nextMembers: RoomMember[] = localMember
        ? [{ ...localMember, role: wasGuest ? 'host' : localMember.role }]
        : [];
      this.updateState({
        members: nextMembers,
        role: wasGuest ? 'host' : this.state.role,
        inMatch: wasGuest ? false : this.state.inMatch,
        wsDirectState: 'idle',
      });
      this.startPingLoop();
      this.callbacks.onPeerLeft(lostPeerId, reason, wasGuest);
      return;
    }

    // Cloud Run WS already closed after 300s; tear down cleanly so user can create/join fresh room
    this.stopPingLoop();
    this.updateState({
      status: 'disconnected',
      peerId: null,
      roomCode: null,
      role: null,
      members: [],
      inMatch: false,
      pingMs: null,
      wsDirectState: 'idle',
    });
    this.callbacks.onPeerLeft(lostPeerId, reason, false);
  }

  private teardownDirect(notifyPeer: boolean): void {
    this.directActive = false;
    this.directOfferSent = false;
    this.directRetried = false;
    this.directPendingIce = [];

    if (this.directUpgradeTimer !== null) {
      window.clearTimeout(this.directUpgradeTimer);
      this.directUpgradeTimer = null;
    }
    if (this.directDisconnectGraceTimer !== null) {
      window.clearTimeout(this.directDisconnectGraceTimer);
      this.directDisconnectGraceTimer = null;
    }
    if (this.directDc) {
      const ch = this.directDc;
      this.directDc = null;
      ch.onopen = null;
      ch.onmessage = null;
      ch.onclose = null;
      ch.onerror = null;
      try {
        if (notifyPeer && ch.readyState === 'open') {
          ch.send(JSON.stringify({ type: 'dc_peer_bye', reason: 'left' }));
        }
        ch.close();
      } catch {
        // Ignore
      }
    }
    if (this.directPc) {
      const pc = this.directPc;
      this.directPc = null;
      pc.onicecandidate = null;
      pc.ondatachannel = null;
      pc.onconnectionstatechange = null;
      pc.oniceconnectionstatechange = null;
      try {
        pc.close();
      } catch {
        // Ignore
      }
    }
  }

  private handleDirectMessage(raw: string): void {
    let msg: Record<string, unknown>;
    try {
      msg = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return;
    }

    const type = typeof msg.type === 'string' ? msg.type : '';
    const fromPeerId =
      typeof msg.fromPeerId === 'string' && msg.fromPeerId
        ? msg.fromPeerId
        : (this.getRemotePeerId() ?? 'peer');

    switch (type) {
      case 'dc_ping': {
        this.sendDirect({ type: 'dc_pong', ts: typeof msg.ts === 'number' ? msg.ts : Date.now() });
        return;
      }

      case 'dc_pong': {
        if (this.lastPingSentAt > 0) {
          const rtt = Math.round(performance.now() - this.lastPingSentAt);
          this.updateState({ pingMs: Math.max(1, rtt) });
        }
        return;
      }

      case 'dc_peer_bye': {
        this.handleDirectPeerBye(String(msg.reason ?? 'left'));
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
        if (this.state.inMatch) return;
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
        if (!this.state.inMatch) return;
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

  private handleRawMessage(raw: string): void {
    let msg: Record<string, unknown>;
    try {
      msg = JSON.parse(raw) as Record<string, unknown>;
    } catch {
      return;
    }
    const type = typeof msg.type === 'string' ? msg.type : '';

    switch (type) {
      case 'welcome': {
        this.updateState({ peerId: String(msg.peerId ?? '') || null });
        return;
      }

      case 'pong': {
        if (!this.isDirectOpen() && this.lastPingSentAt > 0) {
          const rtt = Math.round(performance.now() - this.lastPingSentAt);
          this.updateState({ pingMs: Math.max(1, rtt) });
        }
        return;
      }

      case 'room_created': {
        const members = Array.isArray(msg.members) ? (msg.members as RoomMember[]) : [];
        this.teardownDirect(false);
        this.updateState({
          status: 'in_room',
          peerId: String(msg.peerId ?? this.state.peerId ?? '') || null,
          roomCode: String(msg.code ?? '') || null,
          role: 'host',
          members,
          voiceAttractsStalker: Boolean(msg.voiceAttractsStalker ?? true),
          matchMode: this.parseMatchMode(msg.matchMode),
          stalkerSeat: this.parseSeat(msg.stalkerSeat),
          inMatch: false,
          errorMessage: null,
          wsDirectState: 'idle',
        });
        return;
      }

      case 'room_joined': {
        const members = Array.isArray(msg.members) ? (msg.members as RoomMember[]) : [];
        this.teardownDirect(false);
        this.updateState({
          status: 'in_room',
          peerId: String(msg.peerId ?? this.state.peerId ?? '') || null,
          roomCode: String(msg.code ?? '') || null,
          role: 'guest',
          members,
          voiceAttractsStalker: Boolean(msg.voiceAttractsStalker ?? true),
          matchMode: this.parseMatchMode(msg.matchMode),
          stalkerSeat: this.parseSeat(msg.stalkerSeat),
          inMatch: msg.phase === 'playing',
          errorMessage: null,
          wsDirectState: 'idle',
        });
        if (members.length >= 2) {
          this.maybeStartDirectUpgrade();
        }
        return;
      }

      case 'peer_joined': {
        const members = Array.isArray(msg.members)
          ? (msg.members as RoomMember[])
          : this.state.members;
        const joined: RoomMember = {
          peerId: String(msg.peerId ?? ''),
          name: String(msg.name ?? '队友'),
          role: 'guest',
        };
        this.updateState({ members });
        this.callbacks.onPeerJoined(joined, members);
        if (members.length >= 2) {
          this.maybeStartDirectUpgrade();
        }
        return;
      }

      case 'peer_left': {
        // When direct P2P DataChannel is open, ignore server-side peer_left caused by
        // Cloud Run's 300s WebSocket timeout on the remote peer's signaling socket.
        if (this.isDirectOpen()) {
          return;
        }
        const leavingPeerId = String(msg.peerId ?? '');
        const members = Array.isArray(msg.members) ? (msg.members as RoomMember[]) : [];
        const promotedToHost = Boolean(msg.promotedToHost);
        const alreadyRemoved =
          leavingPeerId.length > 0 &&
          !this.state.members.some((m) => m.peerId === leavingPeerId);
        this.teardownDirect(false);
        this.updateState({
          members,
          role: promotedToHost ? 'host' : this.state.role,
          inMatch: promotedToHost ? false : this.state.inMatch,
          wsDirectState: 'idle',
        });
        if (!alreadyRemoved) {
          this.callbacks.onPeerLeft(
            leavingPeerId,
            String(msg.reason ?? 'left'),
            promotedToHost,
          );
        }
        return;
      }

      case 'room_left': {
        this.teardownDirect(false);
        this.updateState({
          status: 'connected',
          roomCode: null,
          role: null,
          members: [],
          inMatch: false,
          wsDirectState: 'idle',
        });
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
        if (this.state.inMatch) return;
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
        if (!this.state.inMatch) return;
        const members = Array.isArray(msg.members)
          ? (msg.members as RoomMember[])
          : this.state.members;
        this.updateState({ inMatch: false, members });
        this.callbacks.onReturnedToLobby();
        return;
      }

      case 'room_error': {
        const message = String(msg.message ?? '房间操作失败');
        this.updateState({ errorMessage: message });
        this.callbacks.onError(message);
        return;
      }

      case 'player_pose': {
        if (msg.payload && typeof msg.fromPeerId === 'string') {
          this.callbacks.onPlayerPose(msg.fromPeerId, msg.payload as PlayerPosePayload);
        }
        return;
      }

      case 'world_state': {
        if (msg.payload && typeof msg.fromPeerId === 'string') {
          this.callbacks.onWorldTick(msg.fromPeerId, msg.payload as HostWorldTickPayload);
        }
        return;
      }

      case 'game_event': {
        if (msg.payload && typeof msg.fromPeerId === 'string') {
          this.callbacks.onGameEvent(msg.fromPeerId, msg.payload as GameEventPayload);
        }
        return;
      }

      case 'rtc_signal': {
        if (isWsDirectUpgradeSignal(msg.payload)) {
          void this.handleDirectUpgradeSignal(msg.payload);
          return;
        }
        if (msg.payload && typeof msg.fromPeerId === 'string') {
          this.callbacks.onRtcSignal(msg.fromPeerId, msg.payload as RtcSignalPayload);
        }
        return;
      }
    }
  }
}
