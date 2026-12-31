import type {
  CourtyardEscapeState,
  EscapeEnding,
  ExitLocksState,
  FloorNumber,
  ItemId,
  MultiplayerMatchMode,
  P2PHandshakeStep,
  SewerEscapeState,
  SoundEvent,
  StalkerState,
  TransportChannel,
  Vec3Like,
  VersusRole,
  WeaponItemId,
  WsDirectUpgradeState,
} from '../core/types.ts';

export type RoomRole = 'host' | 'guest';

export type RoomConnectionStatus =
  | 'disconnected'
  | 'connecting'
  | 'connected'
  | 'in_room'
  | 'error';

export type VoiceMode = 'spatial' | 'radio';

export type QuickPingKind = 'danger' | 'gather' | 'found';

export interface RoomMember {
  peerId: string;
  name: string;
  role: RoomRole;
}

export interface RoomOptions {
  voiceAttractsStalker: boolean;
  matchMode: MultiplayerMatchMode;
  stalkerSeat: RoomRole;
}

export interface CoopRoomState {
  channel: TransportChannel;
  status: RoomConnectionStatus;
  peerId: string | null;
  roomCode: string | null;
  role: RoomRole | null;
  members: RoomMember[];
  voiceAttractsStalker: boolean;
  matchMode: MultiplayerMatchMode;
  stalkerSeat: RoomRole;
  inMatch: boolean;
  pingMs: number | null;
  errorMessage: string | null;
  p2pStep: P2PHandshakeStep;
  p2pSignalToken: string | null;
  wsDirectState?: WsDirectUpgradeState;
}

export interface PlayerPosePayload {
  position: Vec3Like;
  yaw: number;
  pitch: number;
  floor: FloorNumber;
  isCrouching: boolean;
  isSprinting: boolean;
  isMoving: boolean;
  flashlightOn: boolean;
  hidingSpotId: string | null;
  hidingType: 'wardrobe' | 'bed' | 'under_furniture' | null;
  isDowned: boolean;
  bleedoutRemaining: number;
  heldItem: ItemId | null;
  speaking: boolean;
  /** Used in 1v1 Versus mode */
  versusRole?: VersusRole;
  attackProgress?: number;
  moveSpeed?: number;
}

export interface HostWorldTickPayload {
  elapsedSeconds: number;
  stalker: {
    position: Vec3Like;
    yaw: number;
    floor: FloorNumber;
    state: StalkerState;
    speed: number;
    attackProgress: number;
  };
  locks: ExitLocksState;
  sewerState?: SewerEscapeState;
  courtyardState?: CourtyardEscapeState;
  fuseInstalled: boolean;
  crateOpened: boolean;
  wellRaised?: boolean;
  safeOpened?: boolean;
  plankBridgePlaced?: boolean;
  displayCaseBroken?: boolean;
  exitOpened: boolean;
  sewerOpened?: boolean;
  courtyardOpened?: boolean;
  /** Compact bitmasks for doors, drawers, secret doors & boarded shortcuts reconciliation */
  doorsMask?: number;
  drawersMask?: number;
  secretBookcaseOpen?: boolean;
  secretDoorsMask?: number;
  boardedBrokenMask?: number;
  stalkerStunRemaining?: number;
  hostDowned: boolean;
  hostBleedout: number;
  guestDowned: boolean;
  guestBleedout: number;
  /** Authoritative survivor HP in 1v1 Versus mode */
  survivorHp?: number;
}

export type GameEventPayload =
  | { kind: 'door_set'; doorId: string; open: boolean }
  | { kind: 'drawer_set'; drawerId: string; open: boolean }
  | { kind: 'item_pickup'; uid: string; itemId: ItemId; actorName: string }
  | { kind: 'item_pickup_denied'; uid: string; itemId: ItemId }
  | { kind: 'item_drop'; uid: string; itemId: ItemId; position: Vec3Like; floor: FloorNumber }
  | { kind: 'crate_open'; actorName: string }
  | { kind: 'breaker_fuse'; actorName: string }
  | { kind: 'breaker_power'; actorName: string }
  | { kind: 'exit_chain'; actorName: string }
  | { kind: 'exit_unlock'; actorName: string }
  | { kind: 'exit_escape'; actorName: string; ending?: EscapeEnding }
  | { kind: 'bookcase_set'; open: boolean; actorName: string }
  | { kind: 'secret_door_set'; doorId: string; open: boolean; actorName: string }
  | { kind: 'boarded_break'; shortcutId: string; actorName: string; viaWeapon?: boolean }
  | { kind: 'chute_use'; chuteId?: string; actorName: string }
  | { kind: 'steam_valve_shut'; actorName: string }
  | { kind: 'sewer_gate_unlock'; actorName: string }
  | { kind: 'sewer_grate_break'; actorName: string }
  | { kind: 'well_raise'; actorName: string }
  | { kind: 'safe_open'; actorName: string }
  | { kind: 'plank_bridge_place'; actorName: string }
  | { kind: 'display_case_break'; actorName: string; viaWeapon?: boolean }
  | { kind: 'courtyard_progress'; state: CourtyardEscapeState; actorName: string }
  | { kind: 'alarm_deploy'; position: Vec3Like; floor: FloorNumber; actorName: string }
  | { kind: 'weapon_fire'; weapon: WeaponItemId; position: Vec3Like; floor: FloorNumber }
  | { kind: 'weapon_stun_stalker'; weapon: WeaponItemId; durationSec: number; headshot?: boolean; knockbackDir?: Vec3Like }
  | {
      kind: 'sound_event';
      event: Omit<SoundEvent, 'timestamp'>;
    }
  | {
      kind: 'stalker_footstep';
      position: Vec3Like;
      floor: FloorNumber;
    }
  | {
      kind: 'player_downed';
      targetPeerId: string;
      stalkerFacePos: Vec3Like;
      bleedoutSeconds: number;
    }
  | {
      kind: 'revive_request';
      targetPeerId: string;
      actorName: string;
    }
  | {
      kind: 'player_revived';
      targetPeerId: string;
      actorName: string;
    }
  | {
      kind: 'team_wiped';
      reason: 'both_downed' | 'bleedout';
      stalkerFacePos?: Vec3Like;
    }
  | {
      kind: 'quick_ping';
      pingKind: QuickPingKind;
      actorName: string;
      floor: FloorNumber;
      roomName: string;
      position: Vec3Like;
    }
  | {
      kind: 'voice_shout';
      position: Vec3Like;
      floor: FloorNumber;
      radius: number;
    }
  // 1v1 Asymmetric Versus events
  | {
      kind: 'versus_slash';
      position: Vec3Like;
      floor: FloorNumber;
    }
  | {
      kind: 'versus_hit';
      remainingHp: number;
      stalkerFacePos: Vec3Like;
    }
  | {
      kind: 'versus_hide_check';
      spotId: string;
      spotName: string;
      caught: boolean;
      stalkerFacePos: Vec3Like;
    }
  | {
      kind: 'versus_killed';
      reason: 'slashed' | 'caught_hiding';
      stalkerFacePos: Vec3Like;
    }
  | {
      kind: 'versus_sense_pulse';
      stalkerFloor: FloorNumber;
    };

export type RtcSignalPayload =
  | { signalType: 'offer'; sdp: RTCSessionDescriptionInit }
  | { signalType: 'answer'; sdp: RTCSessionDescriptionInit }
  | { signalType: 'ice'; candidate: RTCIceCandidateInit }
  | { signalType: 'voice_hello' };

export interface VoiceStateSnapshot {
  supported: boolean;
  micEnabled: boolean;
  micMuted: boolean;
  voiceMode: VoiceMode;
  voiceAttractsStalker: boolean;
  localLevel: number; // 0..1
  remoteLevel: number; // 0..1
  peerConnected: boolean;
  remoteHasAudio: boolean;
  error: string | null;
}

export interface CoopTransportCallbacks {
  onStateChange: (state: CoopRoomState) => void;
  onPeerJoined: (member: RoomMember, members: RoomMember[]) => void;
  onPeerLeft: (peerId: string, reason: string, promotedToHost: boolean) => void;
  onMatchStart: (
    seed: number,
    options: RoomOptions,
    members: RoomMember[],
  ) => void;
  onReturnedToLobby: () => void;
  onPlayerPose: (fromPeerId: string, pose: PlayerPosePayload) => void;
  onWorldTick: (fromPeerId: string, tick: HostWorldTickPayload) => void;
  onGameEvent: (fromPeerId: string, event: GameEventPayload) => void;
  onRtcSignal: (fromPeerId: string, signal: RtcSignalPayload) => void;
  onError: (message: string) => void;
}

/**
 * Abstract multiplayer room transport so Option A (Cloud Run WebSocket) and
 * Option B (Serverless WebRTC P2P DataChannel) share identical game & voice logic.
 */
export interface CoopTransport {
  readonly channel: TransportChannel;
  connect(): Promise<void>;
  disconnect(): void;
  getState(): CoopRoomState;
  createRoom(playerName: string, options: RoomOptions): Promise<void>;
  joinRoom(codeOrToken: string, playerName: string): Promise<void>;
  acceptP2PAnswer?(answerToken: string): Promise<void>;
  leaveRoom(): void;
  setRoomOptions(options: Partial<RoomOptions>): void;
  startMatch(seed?: number, allowSolo?: boolean): void;
  returnToLobby(): void;
  sendPlayerPose(pose: PlayerPosePayload): void;
  sendWorldTick(tick: HostWorldTickPayload): void;
  sendGameEvent(event: GameEventPayload): void;
  sendRtcSignal(signal: RtcSignalPayload): void;
}
