import type * as THREE from 'three';

export type GraphicsQuality = 'low' | 'medium' | 'high';

export type FloorNumber = 0 | 1 | 2 | 3;

export type WeaponItemId = 'crossbow' | 'shotgun';

export type PuzzleItemId =
  | 'fuse'
  | 'bolt_cutters'
  | 'crowbar'
  | 'exit_key'
  | 'valve_wheel'
  | 'cellar_key'
  | 'hammer'
  | 'winch_handle'
  | 'wooden_plank'
  | 'safe_key'
  | 'courtyard_key'
  | 'alarm_clock';

export type ItemId = PuzzleItemId | WeaponItemId;

export type InventorySlotIndex = 0 | 1 | 2 | 3;

export type EscapeEnding = 'main_exit' | 'sewer_exit' | 'courtyard_exit';

export type GamePhase = 'menu' | 'playing' | 'paused' | 'dying' | 'dead' | 'escaped';

export type GameMode = 'standard' | 'free' | 'coop' | 'versus';

export type MultiplayerMatchMode = 'coop' | 'versus';

export type VersusRole = 'survivor' | 'stalker';

export type TransportChannel = 'ws' | 'p2p';

export type P2PHandshakeStep =
  | 'idle'
  | 'gathering'
  | 'host_waiting_answer'
  | 'host_connecting'
  | 'guest_waiting_connect'
  | 'connected';

export type WsDirectUpgradeState = 'idle' | 'upgrading' | 'direct' | 'relay_only';

export type StalkerState =
  | 'patrol'
  | 'investigate'
  | 'chase'
  | 'search'
  | 'attacking'
  | 'stunned';

export interface Vec3Like {
  x: number;
  y: number;
  z: number;
}

export interface FloorSlab {
  id: string;
  floor: FloorNumber;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  y: number;
}

export interface SlopeZone {
  id: string;
  fromFloor: FloorNumber;
  toFloor: FloorNumber;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  axis: 'x' | 'z';
  startCoord: number;
  endCoord: number;
  startY: number;
  endY: number;
}

export interface ColliderBox {
  id: string;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  minZ: number;
  maxZ: number;
  blocksVision: boolean;
  enabled: boolean;
  tag?:
    | 'wall'
    | 'door'
    | 'furniture'
    | 'railing'
    | 'wardrobe'
    | 'exit'
    | 'crate'
    | 'boarded'
    | 'secret_door'
    | 'sewer_gate'
    | 'steam_barrier'
    | 'crawl_lintel'
    | 'safe'
    | 'display_case'
    | 'chasm_gate'
    | 'courtyard_exit';
  doorId?: string;
  shortcutId?: string;
}

export interface DoorObject {
  id: string;
  name: string;
  floor: FloorNumber;
  hingePos: Vec3Like;
  centerPos: Vec3Like;
  colliderId: string;
  pivot: THREE.Object3D;
  mesh: THREE.Object3D;
  closedYaw: number;
  openYaw: number;
  isOpen: boolean;
  openProgress: number; // 0 = closed, 1 = fully open
}

export interface DrawerObject {
  id: string;
  name: string;
  floor: FloorNumber;
  room: string;
  mesh: THREE.Object3D;
  closedPos: Vec3Like;
  openOffset: Vec3Like;
  isOpen: boolean;
  openProgress: number;
  /** World position of the interior tray when open (used for item spawn inside drawer) */
  itemAnchorClosed: Vec3Like;
  itemAnchorOpen: Vec3Like;
}

export interface HideSpot {
  id: string;
  name: string;
  type: 'wardrobe' | 'bed' | 'under_furniture';
  floor: FloorNumber;
  room: string;
  /** Standing/interaction target center */
  anchorPos: Vec3Like;
  /** For wardrobe/bed: exact eye/body anchor inside hiding spot */
  insidePos: Vec3Like;
  /** For wardrobe/bed: yaw angle looking straight out */
  lookYaw: number;
  /** For wardrobe/bed: safe position outside when exiting */
  exitPos: Vec3Like;
  /** For under_furniture: XZ bounds where crouching player counts as hidden */
  zone?: {
    minX: number;
    maxX: number;
    minZ: number;
    maxZ: number;
  };
  /** Visual mesh for targeting/highlighting */
  mesh: THREE.Object3D;
  /** Optional wardrobe door pivot for subtle open/close feedback */
  doorPivot?: THREE.Object3D;
}

export interface ItemSpawnSpot {
  id: string;
  floor: FloorNumber;
  room: string;
  allowedItems: ItemId[];
  position: Vec3Like;
  drawerId?: string;
  requiresCrateOpen?: boolean;
  requiresSafeOpen?: boolean;
  requiresWellRaised?: boolean;
  requiresPlankBridge?: boolean;
  requiresDisplayCaseBroken?: boolean;
}

export interface WaypointNode {
  id: string;
  floor: FloorNumber;
  room: string;
  x: number;
  y: number;
  z: number;
  neighbors: string[];
  /** Optional doorId if traversing this node passes through a regular room door */
  doorId?: string;
  /** Optional shortcutId if traversing this node requires a boarded/secret barrier to be opened */
  shortcutId?: string;
  isStair?: boolean;
  /** True if safe as an initial Stalker spawn (far on 2F/3F) */
  stalkerSpawnCandidate?: boolean;
}

export interface ExitDoorRig {
  group: THREE.Group;
  position: Vec3Like;
  doorPivot: THREE.Object3D;
  doorMesh: THREE.Object3D;
  shutterMesh: THREE.Object3D;
  shutterClosedY: number;
  shutterOpenY: number;
  shutterLightMat: THREE.MeshStandardMaterial;
  chainGroup: THREE.Group;
  lockCylinderMesh: THREE.Object3D;
  lockLightMat: THREE.MeshStandardMaterial;
}

export interface BreakerBoxRig {
  group: THREE.Group;
  position: Vec3Like;
  leverPivot: THREE.Object3D;
  fuseMesh: THREE.Object3D;
  statusLightMat: THREE.MeshStandardMaterial;
}

export interface SealedCrateRig {
  group: THREE.Group;
  position: Vec3Like;
  planksGroup: THREE.Group;
  lidMesh: THREE.Object3D;
  keyAnchorPos: Vec3Like;
}

export interface SecretBookcaseRig {
  id: string;
  name: string;
  floor: FloorNumber;
  pivot: THREE.Group;
  mesh: THREE.Object3D;
  position: Vec3Like;
  colliderId: string;
  isOpen: boolean;
  openProgress: number;
}

export interface BoardedShortcutRig {
  id: string;
  name: string;
  floor: FloorNumber;
  room: string;
  group: THREE.Group;
  position: Vec3Like;
  colliderId: string;
  broken: boolean;
}

export interface EscapeChuteRig {
  id: string;
  name: string;
  group: THREE.Group;
  entryPos: Vec3Like;
  landingPos: Vec3Like;
  fromFloor: FloorNumber;
  toFloor: FloorNumber;
  hatchPivot: THREE.Object3D;
  hatchProgress: number;
}

export interface SteamValveRig {
  id: string;
  group: THREE.Group;
  position: Vec3Like;
  wheelPivot: THREE.Object3D;
  steamBarrierGroup: THREE.Group;
  steamBarrierPos: Vec3Like;
  steamColliderId: string;
  statusLightMat: THREE.MeshStandardMaterial;
  steamCleared: boolean;
  wheelInstalled: boolean;
  turnProgress: number;
}

export interface SewerGateRig {
  id: string;
  name: string;
  group: THREE.Group;
  pivot: THREE.Group;
  position: Vec3Like;
  colliderId: string;
  unlocked: boolean;
  openProgress: number;
}

export interface SewerExitRig {
  id: string;
  group: THREE.Group;
  position: Vec3Like;
  grateMesh: THREE.Object3D;
  gratePivot: THREE.Group;
  colliderId: string;
  statusLightMat: THREE.MeshStandardMaterial;
  grateBroken: boolean;
  exitOpened: boolean;
  openProgress: number;
}

export interface SewerEscapeState {
  steamCleared: boolean;
  gateUnlocked: boolean;
  grateBroken: boolean;
}

export interface CourtyardEscapeState {
  barBroken: boolean;
  winchRaised: boolean;
  gateUnlocked: boolean;
}

export interface WellRig {
  id: string;
  group: THREE.Group;
  position: Vec3Like;
  crankPivot: THREE.Group;
  bucketGroup: THREE.Group;
  itemAnchorPos: Vec3Like;
  raised: boolean;
  raiseProgress: number;
}

export interface SafeRig {
  id: string;
  group: THREE.Group;
  position: Vec3Like;
  doorPivot: THREE.Group;
  itemAnchorPos: Vec3Like;
  opened: boolean;
  openProgress: number;
}

export interface PlankBridgeRig {
  id: string;
  group: THREE.Group;
  position: Vec3Like;
  plankMesh: THREE.Object3D;
  gapColliderId: string;
  bridgeSlab: FloorSlab;
  placed: boolean;
}

export interface DisplayCaseRig {
  id: string;
  group: THREE.Group;
  position: Vec3Like;
  glassGroup: THREE.Group;
  colliderId: string;
  itemAnchorPos: Vec3Like;
  broken: boolean;
}

export interface CourtyardExitRig {
  id: string;
  group: THREE.Group;
  position: Vec3Like;
  gateLeftPivot: THREE.Group;
  gateRightPivot: THREE.Group;
  woodenBarMesh: THREE.Object3D;
  winchCrankPivot: THREE.Group;
  statusLightMat: THREE.MeshStandardMaterial;
  colliderId: string;
  barBroken: boolean;
  winchRaised: boolean;
  gateUnlocked: boolean;
  exitOpened: boolean;
  openProgress: number;
}

export interface GlassHazardZone {
  id: string;
  floor: FloorNumber;
  room: string;
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface WorldInstance {
  root: THREE.Group;
  floorSlabs: FloorSlab[];
  slopes: SlopeZone[];
  colliders: ColliderBox[];
  doors: DoorObject[];
  drawers: DrawerObject[];
  hideSpots: HideSpot[];
  itemSpawns: ItemSpawnSpot[];
  waypoints: WaypointNode[];
  exitRig: ExitDoorRig;
  breakerRig: BreakerBoxRig;
  crateRig: SealedCrateRig;
  secretBookcase: SecretBookcaseRig;
  secretDoors: SecretBookcaseRig[];
  boardedShortcuts: BoardedShortcutRig[];
  chuteRig: EscapeChuteRig;
  chuteRigs: EscapeChuteRig[];
  steamValveRig: SteamValveRig;
  sewerGateRig: SewerGateRig;
  sewerExitRig: SewerExitRig;
  wellRig: WellRig;
  safeRig: SafeRig;
  plankBridgeRig: PlankBridgeRig;
  displayCaseRig: DisplayCaseRig;
  courtyardExitRig: CourtyardExitRig;
  glassHazards: GlassHazardZone[];
  update(dt: number, focusPos?: Vec3Like): void;
  setQualityProfile?(quality: GraphicsQuality): void;
  setDoorOpen(doorId: string, open: boolean): void;
  toggleDrawer(drawerId: string): boolean;
  setCrateOpened(opened: boolean): void;
  setBreakerState(fuseInstalled: boolean, powerOn: boolean): void;
  setExitLockVisuals(locks: ExitLocksState, exitOpened: boolean): void;
  setBookcaseOpen(open: boolean): void;
  setSecretDoorOpen(doorId: string, open: boolean): void;
  setBoardedBroken(shortcutId: string, broken: boolean): void;
  setSteamValveState(wheelInstalled: boolean, steamCleared: boolean): void;
  setSewerGateUnlocked(unlocked: boolean): void;
  setSewerExitState(grateBroken: boolean, opened: boolean): void;
  setWellRaised(raised: boolean): void;
  setSafeOpened(opened: boolean): void;
  setPlankBridgePlaced(placed: boolean): void;
  setDisplayCaseBroken(broken: boolean): void;
  setCourtyardExitState(state: CourtyardEscapeState, opened: boolean): void;
  triggerChuteHatch(chuteId?: string): void;
  getOpenShortcutIds(): Set<string>;
  resetDynamicWorld(): void;
}

export interface ExitLocksState {
  shutterOpen: boolean;
  chainCut: boolean;
  mainUnlocked: boolean;
  coopBoltReleased?: boolean;
}

export interface SoundEvent {
  type:
    | 'footstep_walk'
    | 'footstep_sprint'
    | 'door_creak'
    | 'drawer_slide'
    | 'item_drop'
    | 'pry_crate'
    | 'breaker_switch'
    | 'cut_chain'
    | 'unlock_door'
    | 'voice_shout'
    | 'chute_drop'
    | 'secret_door'
    | 'steam_valve'
    | 'break_board'
    | 'sewer_gate'
    | 'crossbow_shot'
    | 'shotgun_blast'
    | 'stalker_stunned'
    | 'glass_crunch'
    | 'alarm_ring'
    | 'well_winch'
    | 'safe_open'
    | 'plank_place';
  position: Vec3Like;
  floor: FloorNumber;
  radius: number;
  timestamp: number;
}

export interface WorldItemInstance {
  uid: string;
  itemId: ItemId;
  position: Vec3Like;
  floor: FloorNumber;
  mesh: THREE.Object3D;
  pickedUp: boolean;
  drawerId?: string;
  hiddenInCrate?: boolean;
  hiddenInSafe?: boolean;
  hiddenInWell?: boolean;
  hiddenInDisplayCase?: boolean;
}

export interface InteractTarget {
  kind:
    | 'item'
    | 'door'
    | 'drawer'
    | 'wardrobe'
    | 'bed'
    | 'breaker'
    | 'crate'
    | 'exit'
    | 'revive'
    | 'check_hide'
    | 'bookcase'
    | 'secret_door'
    | 'boarded'
    | 'chute'
    | 'steam_valve'
    | 'sewer_gate'
    | 'sewer_exit'
    | 'well'
    | 'safe'
    | 'plank_bridge'
    | 'display_case'
    | 'courtyard_exit'
    | 'crawl_tunnel';
  id: string;
  label: string;
  sublabel?: string;
  distance: number;
  canAct: boolean;
  object3D: THREE.Object3D;
}

export interface PlayerSnapshot {
  position: Vec3Like;
  eyePosition: Vec3Like;
  yaw: number;
  pitch: number;
  floor: FloorNumber;
  isCrouching: boolean;
  isSprinting: boolean;
  isMoving: boolean;
  flashlightOn: boolean;
  stamina: number;
  maxStamina: number;
  hidingSpotId: string | null;
  hidingType: 'wardrobe' | 'bed' | 'under_furniture' | null;
}

export interface StalkerSnapshot {
  position: Vec3Like;
  yaw: number;
  floor: FloorNumber;
  state: StalkerState;
  distanceToPlayer: number;
  hasLineOfSight: boolean;
  pathLength: number;
  witnessedHideSpotId: string | null;
}

export interface InventorySnapshot {
  slots: [ItemId | null, ItemId | null, ItemId | null, ItemId | null];
  selectedIndex: InventorySlotIndex;
  selectedItem: ItemId | null;
  weaponAmmo?: Record<WeaponItemId, number>;
}

export interface CoopHudSnapshot {
  enabled: boolean;
  channel: TransportChannel;
  autoFallbackNotice: string | null;
  matchMode: MultiplayerMatchMode;
  stalkerSeat: 'host' | 'guest';
  localVersusRole: VersusRole | null;
  versusResult: 'survivor_escaped' | 'stalker_killed' | null;
  versusHeadstartRemaining: number;
  survivorHp: number;
  survivorMaxHp: number;
  stalkerAttackCooldown: number;
  stalkerSenseCooldown: number;
  stalkerSenseActiveText: string | null;
  stalkerLastNoiseText: string | null;
  p2pStep: P2PHandshakeStep;
  p2pSignalToken: string | null;
  wsDirectState?: WsDirectUpgradeState;
  status: 'disconnected' | 'connecting' | 'connected' | 'in_room' | 'error';
  roomCode: string | null;
  role: 'host' | 'guest' | null;
  pingMs: number | null;
  members: Array<{ peerId: string; name: string; role: 'host' | 'guest' }>;
  localDowned: boolean;
  localBleedout: number;
  teammateConnected: boolean;
  teammateName: string;
  teammateFloor: FloorNumber;
  teammateRoom: string;
  teammateDowned: boolean;
  teammateBleedout: number;
  teammateDistance: number;
  voiceSupported: boolean;
  micEnabled: boolean;
  micMuted: boolean;
  voiceMode: 'spatial' | 'radio';
  voiceAttractsStalker: boolean;
  localVoiceLevel: number;
  remoteVoiceLevel: number;
  voiceConnected: boolean;
  voiceRemoteAudioActive: boolean;
  voiceError: string | null;
  roomError: string | null;
}

export interface HUDStateSnapshot {
  phase: GamePhase;
  mode: GameMode;
  pointerLocked: boolean;
  floor: FloorNumber;
  roomName: string;
  stamina: number;
  maxStamina: number;
  isCrouching: boolean;
  isHiding: boolean;
  hidingType: 'wardrobe' | 'bed' | 'under_furniture' | null;
  flashlightOn: boolean;
  inventory: InventorySnapshot;
  locks: ExitLocksState;
  sewerState?: SewerEscapeState;
  courtyardState?: CourtyardEscapeState;
  coopBoltRequired?: boolean;
  escapeEnding?: EscapeEnding;
  breakerDelayRemaining?: number;
  stalkerStunRemaining?: number;
  localStunnedRemaining?: number;
  weaponCooldown?: number;
  fuseInstalled: boolean;
  crateOpened: boolean;
  target: InteractTarget | null;
  stalkerDistance: number;
  stalkerFloor?: FloorNumber;
  stalkerState: StalkerState;
  noiseAlertLevel: number; // 0..1 visual pulse when player emits loud sound
  elapsedSeconds: number;
  timesSpotted: number;
  muted: boolean;
  sensitivity: number;
  touchAutoAccel: boolean;
  graphicsQuality: GraphicsQuality;
  showFps: boolean;
  fps: number;
  coop?: CoopHudSnapshot;
}

export interface HorrorAudioEngine {
  unlock(): void;
  setMuted(muted: boolean): void;
  isMuted(): boolean;
  getAudioContext(): AudioContext | null;
  setLobbyMusicDucking?(ducked: boolean): void;
  isLobbyMusicActive?(): boolean;
  update(dt: number, player: PlayerSnapshot, stalker: StalkerSnapshot, phase: GamePhase): void;
  playPlayerFootstep(sprinting: boolean): void;
  playStalkerFootstep(stalkerPos: Vec3Like, stalkerFloor: FloorNumber, playerPos: Vec3Like, playerFloor: FloorNumber): void;
  playDoorCreak(distance: number): void;
  playDrawerSlide(): void;
  playItemPickup(): void;
  playItemDrop(): void;
  playPryCrate(): void;
  playBreakerSwitch(powerOn: boolean): void;
  playCutChain(): void;
  playUnlockDoor(): void;
  playWardrobeToggle(): void;
  playSpottedSting(): void;
  playJumpScareSlash(): void;
  playEscapeChime(): void;
  playReviveChime(): void;
  playQuickPing(danger?: boolean): void;
  playCleaverSwing(): void;
  playStalkerHit(): void;
  playSensePulse(): void;
  playCrossbowFire?(): void;
  playShotgunBlast?(): void;
  playDryFire?(): void;
  playBoardBreak?(): void;
  playBookcaseSlide?(): void;
  playChuteSlide?(): void;
  playSteamValveShut?(): void;
  playStalkerStunned?(): void;
  playBreakerCharge?(): void;
  playGlassCrunch?(): void;
  playAlarmRing?(): void;
  playWellWinch?(): void;
  playSafeOpen?(): void;
  playPlankPlace?(): void;
  dispose(): void;
}

export interface UICallbacks {
  onStartGame: (mode?: GameMode) => void;
  onMenuModeChange?: (mode: GameMode) => void;
  onResumeGame: () => void;
  onRestartGame: () => void;
  onReturnToMenu?: () => void;
  onSwitchMode?: (mode: GameMode) => void;
  onSensitivityChange: (value: number) => void;
  onTouchAutoAccelChange?: (enabled: boolean) => void;
  onGraphicsQualityChange?: (quality: GraphicsQuality) => void;
  onToggleShowFps?: () => void;
  onTouchModeChange?: (enabled: boolean) => void;
  onToggleMute: () => void;
  onSelectSlot: (index: InventorySlotIndex) => void;
  onPauseGame?: () => void;
  onTouchMove?: (x: number, y: number) => void;
  onTouchLook?: (deltaYaw: number, deltaPitch: number) => void;
  onTouchInteract?: () => void;
  onTouchSprint?: (active: boolean) => void;
  onTouchCrouch?: () => void;
  onTouchFlashlight?: () => void;
  onTouchDrop?: () => void;
  onFireWeapon?: () => void;
  // Co-op / Versus Room, Channel A/B & 3D Spatial Voice Callbacks
  onSelectTransportChannel?: (channel: TransportChannel) => void;
  onCreateCoopRoom?: (
    playerName: string,
    voiceAttractsStalker: boolean,
    matchMode?: MultiplayerMatchMode,
  ) => void;
  onJoinCoopRoom?: (roomCodeOrToken: string, playerName: string) => void;
  onAcceptP2PAnswer?: (answerToken: string) => void;
  onLeaveCoopRoom?: () => void;
  onSetCoopVoiceAttracts?: (enabled: boolean) => void;
  onSetRoomMatchMode?: (matchMode: MultiplayerMatchMode) => void;
  onSwapVersusRoles?: () => void;
  onStartCoopMatch?: () => void;
  onToggleMic?: () => void;
  onToggleVoiceMode?: () => void;
  onSendQuickPing?: (kind: 'danger' | 'gather') => void;
  onStalkerAttack?: () => void;
  onStalkerSense?: () => void;
}
