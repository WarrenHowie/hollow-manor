import type { MultiplayerMatchMode } from '../core/types.ts';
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
        if (settled) return;
        settled = true;
        this.connectPromise = null;
        try {
          ws.close();
        } catch {
          // Ignore
        }
        const msg = '连接联机房间服务器超时';
        this.updateState({ status: 'error', errorMessage: msg });
        this.callbacks.onError(msg);
        reject(new Error(msg));
      }, CONNECT_TIMEOUT_MS);

      ws.addEventListener('open', () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timeoutId);
        this.connectPromise = null;
        this.updateState({ status: 'connected', errorMessage: null });
        this.startPingLoop();
        resolve();
      });

      ws.addEventListener('message', (event) => {
        this.handleRawMessage(String(event.data));
      });

      ws.addEventListener('error', () => {
        if (!settled) {
          settled = true;
          window.clearTimeout(timeoutId);
          this.connectPromise = null;
          const msg = '无法连接到联机房间服务器';
          this.updateState({ status: 'error', errorMessage: msg });
          this.callbacks.onError(msg);
          reject(new Error(msg));
        }
      });

      ws.addEventListener('close', () => {
        window.clearTimeout(timeoutId);
        this.stopPingLoop();
        const wasInRoom = this.state.roomCode !== null;
        const hadOtherPeer = this.state.members.length > 1;
        this.ws = null;
        this.connectPromise = null;

        if (!settled) {
          settled = true;
          const msg = '与联机服务器的连接已关闭';
          this.updateState({ status: 'error', errorMessage: msg });
          reject(new Error(msg));
          return;
        }

        const otherPeer = this.state.members.find((m) => m.peerId !== this.state.peerId);
        this.updateState({
          status: 'disconnected',
          peerId: null,
          roomCode: null,
          role: null,
          members: [],
          inMatch: false,
          pingMs: null,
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
    });
  }

  public async createRoom(playerName: string, options: RoomOptions): Promise<void> {
    await this.connect();
    this.send({
      type: 'create_room',
      name: playerName,
      voiceAttractsStalker: options.voiceAttractsStalker,
      matchMode: options.matchMode,
      stalkerSeat: options.stalkerSeat,
    });
  }

  public async joinRoom(code: string, playerName: string): Promise<void> {
    await this.connect();
    this.send({
      type: 'join_room',
      code: code.trim().toUpperCase(),
      name: playerName,
    });
  }

  public leaveRoom(): void {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.send({ type: 'leave_room' });
    }
    this.updateState({
      status: this.ws && this.ws.readyState === WebSocket.OPEN ? 'connected' : 'disconnected',
      roomCode: null,
      role: null,
      members: [],
      inMatch: false,
    });
  }

  public setRoomOptions(options: Partial<RoomOptions>): void {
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
    this.send(payload);
  }

  public startMatch(seed?: number, allowSolo = false): void {
    this.send({
      type: 'start_match',
      seed,
      allowSolo,
    });
  }

  public returnToLobby(): void {
    this.send({ type: 'return_to_lobby' });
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

  private send(data: Record<string, unknown>): void {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
    try {
      this.ws.send(JSON.stringify(data));
    } catch {
      // Ignore closed socket writes
    }
  }

  private startPingLoop(): void {
    this.stopPingLoop();
    const doPing = (): void => {
      if (!this.ws || this.ws.readyState !== WebSocket.OPEN) return;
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

  private parseMatchMode(raw: unknown): MultiplayerMatchMode {
    return raw === 'versus' ? 'versus' : 'coop';
  }

  private parseSeat(raw: unknown): RoomRole {
    return raw === 'guest' ? 'guest' : 'host';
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
        if (this.lastPingSentAt > 0) {
          const rtt = Math.round(performance.now() - this.lastPingSentAt);
          this.updateState({ pingMs: Math.max(1, rtt) });
        }
        return;
      }

      case 'room_created': {
        const members = Array.isArray(msg.members) ? (msg.members as RoomMember[]) : [];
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
        });
        return;
      }

      case 'room_joined': {
        const members = Array.isArray(msg.members) ? (msg.members as RoomMember[]) : [];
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
        });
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
        return;
      }

      case 'peer_left': {
        const members = Array.isArray(msg.members) ? (msg.members as RoomMember[]) : [];
        const promotedToHost = Boolean(msg.promotedToHost);
        this.updateState({
          members,
          role: promotedToHost ? 'host' : this.state.role,
          inMatch: promotedToHost ? false : this.state.inMatch,
        });
        this.callbacks.onPeerLeft(
          String(msg.peerId ?? ''),
          String(msg.reason ?? 'left'),
          promotedToHost,
        );
        return;
      }

      case 'room_left': {
        this.updateState({
          status: 'connected',
          roomCode: null,
          role: null,
          members: [],
          inMatch: false,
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
        if (msg.payload && typeof msg.fromPeerId === 'string') {
          this.callbacks.onRtcSignal(msg.fromPeerId, msg.payload as RtcSignalPayload);
        }
        return;
      }
    }
  }
}
