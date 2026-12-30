import type {
  ExitLocksState,
  FloorNumber,
  ItemId,
  SoundEvent,
  StalkerState,
  Vec3Like,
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

export interface CoopRoomState {
  status: RoomConnectionStatus;
  peerId: string | null;
  roomCode: string | null;
  role: RoomRole | null;
  members: RoomMember[];
  voiceAttractsStalker: boolean;
  inMatch: boolean;
  pingMs: number | null;
  errorMessage: string | null;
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
  fuseInstalled: boolean;
  crateOpened: boolean;
  exitOpened: boolean;
  hostDowned: boolean;
  hostBleedout: number;
  guestDowned: boolean;
  guestBleedout: number;
}

export type GameEventPayload =
  | { kind: 'door_set'; doorId: string; open: boolean }
  | { kind: 'drawer_set'; drawerId: string; open: boolean }
  | { kind: 'item_pickup'; uid: string; itemId: ItemId; actorName: string }
  | { kind: 'item_drop'; uid: string; itemId: ItemId; position: Vec3Like; floor: FloorNumber }
  | { kind: 'crate_open'; actorName: string }
  | { kind: 'breaker_fuse'; actorName: string }
  | { kind: 'breaker_power'; actorName: string }
  | { kind: 'exit_chain'; actorName: string }
  | { kind: 'exit_unlock'; actorName: string }
  | { kind: 'exit_escape'; actorName: string }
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
  onMatchStart: (seed: number, voiceAttractsStalker: boolean, members: RoomMember[]) => void;
  onReturnedToLobby: () => void;
  onPlayerPose: (fromPeerId: string, pose: PlayerPosePayload) => void;
  onWorldTick: (fromPeerId: string, tick: HostWorldTickPayload) => void;
  onGameEvent: (fromPeerId: string, event: GameEventPayload) => void;
  onRtcSignal: (fromPeerId: string, signal: RtcSignalPayload) => void;
  onError: (message: string) => void;
}

/**
 * Abstract multiplayer room transport so Option A (Cloud Run WebSocket) and
 * future Option B (WebRTC P2P) share identical game & voice logic.
 */
export interface CoopTransport {
  connect(): Promise<void>;
  disconnect(): void;
  getState(): CoopRoomState;
  createRoom(playerName: string, voiceAttractsStalker: boolean): Promise<void>;
  joinRoom(code: string, playerName: string): Promise<void>;
  leaveRoom(): void;
  setRoomOptions(voiceAttractsStalker: boolean): void;
  startMatch(seed?: number, allowSolo?: boolean): void;
  returnToLobby(): void;
  sendPlayerPose(pose: PlayerPosePayload): void;
  sendWorldTick(tick: HostWorldTickPayload): void;
  sendGameEvent(event: GameEventPayload): void;
  sendRtcSignal(signal: RtcSignalPayload): void;
}
