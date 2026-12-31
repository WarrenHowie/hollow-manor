import type { TransportChannel } from '../core/types.ts';
import { isP2POfferToken } from './p2pToken.ts';
import type {
  CoopRoomState,
  CoopTransport,
  CoopTransportCallbacks,
  GameEventPayload,
  HostWorldTickPayload,
  PlayerPosePayload,
  RoomOptions,
  RtcSignalPayload,
} from './protocol.ts';
import { WebRtcP2PCoopTransport } from './WebRtcP2PCoopTransport.ts';
import { WebSocketCoopTransport } from './WebSocketCoopTransport.ts';

export interface CoopTransportSwitchCallbacks extends CoopTransportCallbacks {
  onAutoFallback?: (reason: string) => void;
}

/**
 * Facade combining Option A (Cloud Run WebSocket Room Server) and Option B
 * (Serverless WebRTC P2P DataChannel) behind a single CoopTransport interface.
 * - Supports explicit A/B channel switching before entering a room.
 * - Automatically falls back from Channel A -> Channel B when the cloud room
 *   server is unreachable or times out (e.g. mainland China users without proxy).
 */
export class CoopTransportSwitch implements CoopTransport {
  private activeChannel: TransportChannel = 'ws';
  private readonly wsTransport: WebSocketCoopTransport;
  private readonly p2pTransport: WebRtcP2PCoopTransport;
  private readonly callbacks: CoopTransportSwitchCallbacks;
  private autoFallbackNotice: string | null = null;
  private suppressWsErrorDuringFallback = false;

  constructor(
    callbacks: CoopTransportSwitchCallbacks,
    initialChannel: TransportChannel = 'ws',
    wsUrl?: string,
  ) {
    this.callbacks = callbacks;
    this.activeChannel = initialChannel;

    const wrapCallbacks = (owner: TransportChannel): CoopTransportCallbacks => ({
      onStateChange: (state) => {
        if (this.activeChannel !== owner) return;
        this.callbacks.onStateChange(state);
      },
      onPeerJoined: (member, members) => {
        if (this.activeChannel !== owner) return;
        this.callbacks.onPeerJoined(member, members);
      },
      onPeerLeft: (peerId, reason, promotedToHost) => {
        if (this.activeChannel !== owner) return;
        this.callbacks.onPeerLeft(peerId, reason, promotedToHost);
      },
      onMatchStart: (seed, options, members) => {
        if (this.activeChannel !== owner) return;
        this.callbacks.onMatchStart(seed, options, members);
      },
      onReturnedToLobby: () => {
        if (this.activeChannel !== owner) return;
        this.callbacks.onReturnedToLobby();
      },
      onPlayerPose: (fromPeerId, pose) => {
        if (this.activeChannel !== owner) return;
        this.callbacks.onPlayerPose(fromPeerId, pose);
      },
      onWorldTick: (fromPeerId, tick) => {
        if (this.activeChannel !== owner) return;
        this.callbacks.onWorldTick(fromPeerId, tick);
      },
      onGameEvent: (fromPeerId, event) => {
        if (this.activeChannel !== owner) return;
        this.callbacks.onGameEvent(fromPeerId, event);
      },
      onRtcSignal: (fromPeerId, signal) => {
        if (this.activeChannel !== owner) return;
        this.callbacks.onRtcSignal(fromPeerId, signal);
      },
      onError: (message) => {
        if (this.activeChannel !== owner) return;
        if (owner === 'ws' && this.suppressWsErrorDuringFallback) return;
        this.callbacks.onError(message);
      },
    });

    this.wsTransport = new WebSocketCoopTransport(wrapCallbacks('ws'), wsUrl);
    this.p2pTransport = new WebRtcP2PCoopTransport(wrapCallbacks('p2p'));
  }

  public get channel(): TransportChannel {
    return this.activeChannel;
  }

  public getAutoFallbackNotice(): string | null {
    return this.autoFallbackNotice;
  }

  public clearAutoFallbackNotice(): void {
    this.autoFallbackNotice = null;
  }

  public setChannel(nextChannel: TransportChannel, autoFallbackReason?: string): void {
    const curState = this.current().getState();
    if (curState.inMatch) return;

    if (this.activeChannel !== nextChannel) {
      this.current().disconnect();
      this.activeChannel = nextChannel;
    }

    if (autoFallbackReason !== undefined) {
      this.autoFallbackNotice = autoFallbackReason;
    } else if (nextChannel === 'ws') {
      this.autoFallbackNotice = null;
    }

    this.callbacks.onStateChange(this.getState());
  }

  public async connect(): Promise<void> {
    await this.current().connect();
  }

  public disconnect(): void {
    this.wsTransport.disconnect();
    this.p2pTransport.disconnect();
  }

  public getState(): CoopRoomState {
    return this.current().getState();
  }

  public async createRoom(playerName: string, options: RoomOptions): Promise<void> {
    if (this.activeChannel === 'p2p') {
      await this.p2pTransport.createRoom(playerName, options);
      return;
    }

    this.autoFallbackNotice = null;
    this.suppressWsErrorDuringFallback = true;
    try {
      await this.wsTransport.createRoom(playerName, options);
      this.suppressWsErrorDuringFallback = false;
    } catch {
      this.suppressWsErrorDuringFallback = false;
      const reason =
        '房间服务器暂不可达，已自动降级为「通道 B · 免代理直连」并生成邀请口令';
      this.setChannel('p2p', reason);
      this.callbacks.onAutoFallback?.(reason);
      await this.p2pTransport.createRoom(playerName, options);
    }
  }

  public async joinRoom(codeOrToken: string, playerName: string): Promise<void> {
    // Smart auto-detection: if user pasted a P2P invite token (HMO...) while on Channel A,
    // seamlessly switch to Channel B and process it.
    if (this.activeChannel === 'ws' && isP2POfferToken(codeOrToken)) {
      const reason = '检测到免代理直连邀请口令，已自动切换至「通道 B · 免代理直连」';
      this.setChannel('p2p', reason);
      this.callbacks.onAutoFallback?.(reason);
      await this.p2pTransport.joinRoom(codeOrToken, playerName);
      return;
    }

    if (this.activeChannel === 'p2p') {
      await this.p2pTransport.joinRoom(codeOrToken, playerName);
      return;
    }

    this.autoFallbackNotice = null;
    this.suppressWsErrorDuringFallback = true;
    try {
      await this.wsTransport.joinRoom(codeOrToken, playerName);
      this.suppressWsErrorDuringFallback = false;
    } catch {
      this.suppressWsErrorDuringFallback = false;
      const reason =
        '房间服务器暂不可达，已自动切换至「通道 B · 免代理直连」：请向房主索取邀请口令粘贴加入';
      this.setChannel('p2p', reason);
      this.callbacks.onAutoFallback?.(reason);
    }
  }

  public async acceptP2PAnswer(answerToken: string): Promise<void> {
    if (this.activeChannel !== 'p2p') {
      this.callbacks.onError('当前未处于通道 B 直连模式');
      return;
    }
    await this.p2pTransport.acceptP2PAnswer(answerToken);
  }

  public leaveRoom(): void {
    this.current().leaveRoom();
  }

  public setRoomOptions(options: Partial<RoomOptions>): void {
    this.current().setRoomOptions(options);
  }

  public startMatch(seed?: number, allowSolo?: boolean): void {
    this.current().startMatch(seed, allowSolo);
  }

  public returnToLobby(): void {
    this.current().returnToLobby();
  }

  public sendPlayerPose(pose: PlayerPosePayload): void {
    this.current().sendPlayerPose(pose);
  }

  public sendWorldTick(tick: HostWorldTickPayload): void {
    this.current().sendWorldTick(tick);
  }

  public sendGameEvent(event: GameEventPayload): void {
    this.current().sendGameEvent(event);
  }

  public sendRtcSignal(signal: RtcSignalPayload): void {
    this.current().sendRtcSignal(signal);
  }

  private current(): CoopTransport {
    return this.activeChannel === 'p2p' ? this.p2pTransport : this.wsTransport;
  }
}
