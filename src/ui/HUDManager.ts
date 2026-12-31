import { isWeaponItem, ITEM_METADATA } from '../core/constants.ts';
import { clamp, formatFloorLabel } from '../core/math.ts';
import type {
  GameMode,
  GamePhase,
  GraphicsQuality,
  HUDStateSnapshot,
  ItemId,
  MultiplayerMatchMode,
  UICallbacks,
} from '../core/types.ts';
import {
  adaptCopyForTouch,
  computeTouchLookDelta,
  mapTouchToStageAxes,
} from './touchHelpers.ts';

export type ToastTone = 'info' | 'warn' | 'danger' | 'success';

interface SlotRefs {
  button: HTMLButtonElement;
  icon: HTMLSpanElement;
  name: HTMLSpanElement;
  renderedItem: ItemId | null | undefined;
}
import { ITEM_SVG_ICONS, MENU_SVG_ICONS } from './hud/icons.ts';
import {
  detectInitialTouchMode,
  escapeHtml,
  formatDuration,
  getTouchInteractLabel,
  itemColorHex,
  stripFloorPrefix,
} from './hud/format.ts';
import { buildHudMarkup } from './hud/markup.ts';

export class HUDManager {
  private readonly container: HTMLElement;
  private readonly callbacks: UICallbacks;
  private readonly abortController = new AbortController();

  // Root wrapper
  private readonly root: HTMLDivElement;

  // Atmospheric overlays
  private readonly dangerVignette: HTMLDivElement;
  private readonly stunOverlay: HTMLDivElement;
  private readonly wardrobeOverlay: HTMLDivElement;
  private readonly underHideOverlay: HTMLDivElement;
  private readonly jumpScareOverlay: HTMLDivElement;

  // Screens
  private readonly menuScreen: HTMLElement;
  private readonly hudLayer: HTMLElement;
  private readonly pauseScreen: HTMLElement;
  private readonly deathScreen: HTMLElement;
  private readonly winScreen: HTMLElement;

  // Top-left status & checklist
  private readonly statusPanel: HTMLDivElement;
  private readonly floorBadge: HTMLSpanElement;
  private readonly modeBadge: HTMLSpanElement;
  private readonly roomLabel: HTMLSpanElement;
  private readonly checklistTitle: HTMLSpanElement;
  private readonly locksCount: HTMLSpanElement;
  private readonly lockShutterChip: HTMLSpanElement;
  private readonly lockChainChip: HTMLSpanElement;
  private readonly lockMainChip: HTMLSpanElement;
  private readonly lockShutterRow: HTMLLIElement;
  private readonly lockShutterNote: HTMLSpanElement;
  private readonly lockChainRow: HTMLLIElement;
  private readonly lockChainNote: HTMLSpanElement;
  private readonly lockMainRow: HTMLLIElement;
  private readonly lockMainNote: HTMLSpanElement;
  private readonly lockSewerRow: HTMLLIElement;
  private readonly lockSewerNote: HTMLSpanElement;

  // Top-center pointer lock pill & toast
  private readonly pointerPill: HTMLDivElement;
  private readonly toastEl: HTMLDivElement;

  // Center reticle & interact prompt
  private readonly crosshairEl: HTMLDivElement;
  private readonly interactPrompt: HTMLDivElement;
  private readonly interactLabel: HTMLDivElement;
  private readonly interactSublabel: HTMLDivElement;

  // Bottom-left vitals
  private readonly staminaFill: HTMLDivElement;
  private readonly staminaWrap: HTMLDivElement;
  private readonly postureBadge: HTMLSpanElement;
  private readonly flashlightBadge: HTMLSpanElement;
  private readonly noiseIndicator: HTMLDivElement;
  private readonly noiseBars: HTMLSpanElement[];

  // Bottom-center inventory & Stalker action bar
  private readonly inventoryWrap: HTMLDivElement;
  private readonly selectedHintWrap: HTMLDivElement;
  private readonly selectedDesc: HTMLSpanElement;
  private readonly dropHint: HTMLSpanElement;
  private readonly slots: [SlotRefs, SlotRefs, SlotRefs, SlotRefs];
  private readonly stalkerActionBar: HTMLDivElement;
  private readonly stalkerAttackChip: HTMLSpanElement;
  private readonly stalkerSenseChip: HTMLSpanElement;

  // Menu & Mode controls
  private readonly btnModeStandard: HTMLButtonElement;
  private readonly btnModeCoop: HTMLButtonElement;
  private readonly btnModeVersus: HTMLButtonElement;
  private readonly btnModeFree: HTMLButtonElement;
  private readonly btnStart: HTMLButtonElement;
  private readonly btnStartLabel: HTMLSpanElement;
  private readonly menuModeHint: HTMLSpanElement;
  private readonly menuTopModeChip: HTMLSpanElement;
  private readonly btnMenuGuideTop: HTMLButtonElement;
  private readonly btnMenuSettingsTop: HTMLButtonElement;
  private readonly btnMenuGuide: HTMLButtonElement;
  private readonly btnMenuMute: HTMLButtonElement;
  private readonly btnMenuTouch: HTMLButtonElement;
  private readonly btnMenuTouchLabel: HTMLSpanElement;
  private readonly menuGuideModal: HTMLDivElement;
  private readonly btnGuideClose: HTMLButtonElement;
  private readonly menuSettingsModal: HTMLDivElement;
  private readonly btnSettingsClose: HTMLButtonElement;
  private readonly menuSensitivitySlider: HTMLInputElement;
  private readonly menuSensitivityValue: HTMLSpanElement;
  private readonly menuAutoAccelBtn: HTMLButtonElement;
  private readonly menuShowFpsBtn: HTMLButtonElement;
  private readonly menuQualityButtons: HTMLButtonElement[];
  private readonly menuSensPresetButtons: HTMLButtonElement[];
  private readonly fpsPill: HTMLDivElement;
  private lastMenuMuted: boolean | null = null;

  // Co-op / Versus Room Modal (Channel A & B) & In-Game Voice/Teammate HUD
  private readonly coopModal: HTMLDivElement;
  private readonly btnCoopClose: HTMLButtonElement;
  private readonly coopPreView: HTMLDivElement;
  private readonly coopLobbyView: HTMLDivElement;
  private readonly btnChannelWs: HTMLButtonElement;
  private readonly btnChannelP2P: HTMLButtonElement;
  private readonly coopFallbackBanner: HTMLDivElement;
  private readonly coopChannelWsPane: HTMLDivElement;
  private readonly coopChannelP2PPane: HTMLDivElement;
  private readonly coopP2PIdleBox: HTMLDivElement;
  private readonly coopP2PHostBox: HTMLDivElement;
  private readonly coopP2PGuestBox: HTMLDivElement;
  private readonly btnPreModeCoop: HTMLButtonElement;
  private readonly btnPreModeVersus: HTMLButtonElement;
  private readonly coopNameInput: HTMLInputElement;
  private readonly coopCodeInput: HTMLInputElement;
  private readonly coopVoiceAttractsCreate: HTMLInputElement;
  private readonly btnCoopCreate: HTMLButtonElement;
  private readonly btnCoopJoin: HTMLButtonElement;
  private readonly btnP2PCreate: HTMLButtonElement;
  private readonly coopP2POfferInput: HTMLTextAreaElement;
  private readonly btnP2PJoin: HTMLButtonElement;
  private readonly coopP2POfferOutput: HTMLTextAreaElement;
  private readonly btnP2PCopyOffer: HTMLButtonElement;
  private readonly btnP2PCopyOfferLink: HTMLButtonElement;
  private readonly coopP2PAnswerInput: HTMLTextAreaElement;
  private readonly btnP2PAcceptAnswer: HTMLButtonElement;
  private readonly btnP2PCancelHost: HTMLButtonElement;
  private readonly coopP2PAnswerOutput: HTMLTextAreaElement;
  private readonly btnP2PCopyAnswer: HTMLButtonElement;
  private readonly btnP2PCancelGuest: HTMLButtonElement;
  private readonly coopModalError: HTMLDivElement;
  private readonly coopRoomChannelTag: HTMLSpanElement;
  private readonly coopRoomCodeEl: HTMLElement;
  private readonly coopPingEl: HTMLElement;
  private readonly btnCoopCopyLink: HTMLButtonElement;
  private readonly btnLobbyModeCoop: HTMLButtonElement;
  private readonly btnLobbyModeVersus: HTMLButtonElement;
  private readonly btnLobbySwapRoles: HTMLButtonElement;
  private readonly coopMembersList: HTMLDivElement;
  private readonly btnCoopLobbyMic: HTMLButtonElement;
  private readonly coopLobbyMicBar: HTMLDivElement;
  private readonly coopLobbyRemoteMicBar: HTMLDivElement;
  private readonly coopLobbyVoiceStatus: HTMLSpanElement;
  private readonly btnCoopLobbyVoiceMode: HTMLButtonElement;
  private readonly coopVoiceAttractsRoom: HTMLInputElement;
  private readonly btnCoopStartMatch: HTMLButtonElement;
  private readonly coopGuestWaitNote: HTMLDivElement;
  private readonly btnCoopLeave: HTMLButtonElement;

  private readonly coopHudPanel: HTMLDivElement;
  private readonly coopHudTeammateName: HTMLSpanElement;
  private readonly coopHudTeammateLoc: HTMLSpanElement;
  private readonly coopHudTeammateDot: HTMLSpanElement;
  private readonly coopHudRoomChip: HTMLSpanElement;
  private readonly btnHudMic: HTMLButtonElement;
  private readonly hudMicBar: HTMLDivElement;
  private readonly btnHudVoiceMode: HTMLButtonElement;
  private readonly btnHudPing: HTMLButtonElement;
  private readonly downedBanner: HTMLDivElement;
  private readonly downedBannerHint: HTMLSpanElement;
  private readonly downedBannerTimer: HTMLElement;
  private readonly headstartBanner: HTMLDivElement;
  private readonly headstartBannerText: HTMLSpanElement;

  // Pause controls
  private readonly pauseSubEl: HTMLElement;
  private readonly sensitivitySlider: HTMLInputElement;
  private readonly sensitivityValue: HTMLSpanElement;
  private readonly pauseSensPresetButtons: HTMLButtonElement[];
  private readonly pauseAutoAccelBtn: HTMLButtonElement;
  private readonly pauseQualityButtons: HTMLButtonElement[];
  private readonly pauseShowFpsBtn: HTMLButtonElement;
  private readonly muteButton: HTMLButtonElement;
  private readonly touchToggleButton: HTMLButtonElement;
  private readonly modeSwitchPauseButton: HTMLButtonElement;

  // Touch controls layer
  private readonly touchLayer: HTMLDivElement;
  private readonly touchLookZone: HTMLDivElement;
  private readonly touchJoystick: HTMLDivElement;
  private readonly touchJoystickKnob: HTMLDivElement;
  private readonly btnTouchPause: HTMLButtonElement;
  private readonly btnTouchInteract: HTMLButtonElement;
  private readonly touchInteractLabel: HTMLSpanElement;
  private readonly btnTouchSprint: HTMLButtonElement;
  private readonly btnTouchCrouch: HTMLButtonElement;
  private readonly btnTouchFlashlight: HTMLButtonElement;
  private readonly touchFlashlightLabel: HTMLSpanElement;
  private readonly btnTouchDrop: HTMLButtonElement;
  private readonly touchDropLabel: HTMLSpanElement;

  // Death & Win stat values
  private readonly deathEyebrowEl: HTMLElement;
  private readonly deathTitleEl: HTMLElement;
  private readonly deathCauseEl: HTMLElement;
  private readonly deathTimeVal: HTMLElement;
  private readonly deathLocksVal: HTMLElement;
  private readonly deathSpottedVal: HTMLElement;
  private readonly btnRestartDeath: HTMLButtonElement;
  private readonly btnTryFreeDeath: HTMLButtonElement;
  private readonly winEyebrowEl: HTMLElement;
  private readonly winTitleEl: HTMLElement;
  private readonly winDescEl: HTMLElement;
  private readonly winTimeVal: HTMLElement;
  private readonly winSpottedVal: HTMLElement;
  private readonly winLocksVal: HTMLElement;
  private readonly btnRestartWin: HTMLButtonElement;
  private readonly btnTryStandardWin: HTMLButtonElement;

  // Internal state & timers
  private currentPhase: GamePhase | null = null;
  private selectedMenuMode: GameMode = 'standard';
  private selectedRoomMatchMode: MultiplayerMatchMode = 'coop';
  private currentMode: GameMode = 'standard';
  private isLocalStalker = false;
  private lastHasInteractTarget = false;
  private lastSelectedWeapon = false;
  private lastP2PSignalToken = '';
  private toastTimer: number | null = null;
  private jumpScareTimer: number | null = null;
  private manualJumpScareActive = false;
  private sliderDragging = false;
  private touchMode = false;
  private forcedLandscape = false;
  private stageWidth = 844;
  private currentSensitivity = 1.0;
  private currentTouchAutoAccel = true;
  private currentShowFps = false;
  private lastDangerStr = '';
  private lastStaminaWidth = '';
  private lastNoiseKey = '';
  private lastHudMicWidth = '';
  private lastHudPingVisible = true;
  private lastSettingsKey = '';
  private cachedJoystickRect: DOMRect | null = null;
  private lastTouchCrouchPressed = '';
  private lastTouchFlashPressed = '';
  private joyPointerId: number | null = null;
  private lookPointerId: number | null = null;
  private lookLastX = 0;
  private lookLastY = 0;
  private touchSprintActive = false;
  private lastIsHiding = false;
  private lastIsWardrobeHiding = false;
  private lastIsCrouching = false;
  private lastPointerLocked = false;
  private lastCoopMembersKey = '';
  private lastCoopRoomCode: string | null = null;
  private readonly touchClickTimers = new Set<number>();

  constructor(container: HTMLElement, callbacks: UICallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    this.root = document.createElement('div');
    this.root.className = 'hm-ui-root';
    this.root.innerHTML = buildHudMarkup();
    this.container.replaceChildren(this.root);

    // Query cached DOM refs
    this.dangerVignette = this.mustQuery<HTMLDivElement>('.hm-danger-vignette');
    this.stunOverlay = this.mustQuery<HTMLDivElement>('.hm-stun-overlay');
    this.wardrobeOverlay = this.mustQuery<HTMLDivElement>('.hm-wardrobe-overlay');
    this.underHideOverlay = this.mustQuery<HTMLDivElement>('.hm-underhide-overlay');
    this.jumpScareOverlay = this.mustQuery<HTMLDivElement>('.hm-jumpscare-overlay');

    this.menuScreen = this.mustQuery<HTMLElement>('.hm-screen-menu');
    this.hudLayer = this.mustQuery<HTMLElement>('.hm-hud');
    this.pauseScreen = this.mustQuery<HTMLElement>('.hm-screen-pause');
    this.deathScreen = this.mustQuery<HTMLElement>('.hm-screen-dead');
    this.winScreen = this.mustQuery<HTMLElement>('.hm-screen-escaped');

    this.statusPanel = this.mustQuery<HTMLDivElement>('.hm-status-panel');
    this.floorBadge = this.mustQuery<HTMLSpanElement>('[data-hm="floor-badge"]');
    this.modeBadge = this.mustQuery<HTMLSpanElement>('[data-hm="mode-badge"]');
    this.roomLabel = this.mustQuery<HTMLSpanElement>('[data-hm="room-label"]');
    this.checklistTitle = this.mustQuery<HTMLSpanElement>('[data-hm="checklist-title"]');
    this.locksCount = this.mustQuery<HTMLSpanElement>('[data-hm="locks-count"]');
    this.lockShutterChip = this.mustQuery<HTMLSpanElement>('[data-hm="chip-shutter"]');
    this.lockChainChip = this.mustQuery<HTMLSpanElement>('[data-hm="chip-chain"]');
    this.lockMainChip = this.mustQuery<HTMLSpanElement>('[data-hm="chip-main"]');
    this.lockShutterRow = this.mustQuery<HTMLLIElement>('[data-hm="lock-shutter"]');
    this.lockShutterNote = this.mustQuery<HTMLSpanElement>('[data-hm="lock-shutter-note"]');
    this.lockChainRow = this.mustQuery<HTMLLIElement>('[data-hm="lock-chain"]');
    this.lockChainNote = this.mustQuery<HTMLSpanElement>('[data-hm="lock-chain-note"]');
    this.lockMainRow = this.mustQuery<HTMLLIElement>('[data-hm="lock-main"]');
    this.lockMainNote = this.mustQuery<HTMLSpanElement>('[data-hm="lock-main-note"]');
    this.lockSewerRow = this.mustQuery<HTMLLIElement>('[data-hm="lock-sewer"]');
    this.lockSewerNote = this.mustQuery<HTMLSpanElement>('[data-hm="lock-sewer-note"]');

    this.pointerPill = this.mustQuery<HTMLDivElement>('.hm-pointer-pill');
    this.toastEl = this.mustQuery<HTMLDivElement>('.hm-toast');

    this.crosshairEl = this.mustQuery<HTMLDivElement>('.hm-crosshair');
    this.interactPrompt = this.mustQuery<HTMLDivElement>('.hm-interact-prompt');
    this.interactLabel = this.mustQuery<HTMLDivElement>('[data-hm="interact-label"]');
    this.interactSublabel = this.mustQuery<HTMLDivElement>('[data-hm="interact-sublabel"]');

    this.staminaWrap = this.mustQuery<HTMLDivElement>('.hm-stamina-wrap');
    this.staminaFill = this.mustQuery<HTMLDivElement>('[data-hm="stamina-fill"]');
    this.postureBadge = this.mustQuery<HTMLSpanElement>('[data-hm="posture-badge"]');
    this.flashlightBadge = this.mustQuery<HTMLSpanElement>('[data-hm="flashlight-badge"]');
    this.noiseIndicator = this.mustQuery<HTMLDivElement>('[data-hm="noise-indicator"]');
    this.noiseBars = Array.from(
      this.noiseIndicator.querySelectorAll<HTMLSpanElement>('.hm-noise-bar'),
    );

    this.inventoryWrap = this.mustQuery<HTMLDivElement>('.hm-inventory-wrap');
    this.selectedHintWrap = this.mustQuery<HTMLDivElement>('.hm-selected-hint');
    this.selectedDesc = this.mustQuery<HTMLSpanElement>('[data-hm="selected-desc"]');
    this.dropHint = this.mustQuery<HTMLSpanElement>('[data-hm="drop-hint"]');
    this.stalkerActionBar = this.mustQuery<HTMLDivElement>('.hm-stalker-action-bar');
    this.stalkerAttackChip = this.mustQuery<HTMLSpanElement>('[data-hm="stalker-attack-chip"]');
    this.stalkerSenseChip = this.mustQuery<HTMLSpanElement>('[data-hm="stalker-sense-chip"]');

    const slotButtons = Array.from(
      this.root.querySelectorAll<HTMLButtonElement>('.hm-inv-slot'),
    );
    const makeSlotRef = (idx: 0 | 1 | 2 | 3): SlotRefs => {
      const button = slotButtons[idx];
      return {
        button,
        icon: button.querySelector<HTMLSpanElement>('.hm-slot-icon')!,
        name: button.querySelector<HTMLSpanElement>('.hm-slot-name')!,
        renderedItem: undefined,
      };
    };
    this.slots = [makeSlotRef(0), makeSlotRef(1), makeSlotRef(2), makeSlotRef(3)];

    this.btnModeStandard = this.mustQuery<HTMLButtonElement>('#btn-mode-standard');
    this.btnModeCoop = this.mustQuery<HTMLButtonElement>('#btn-mode-coop');
    this.btnModeVersus = this.mustQuery<HTMLButtonElement>('#btn-mode-versus');
    this.btnModeFree = this.mustQuery<HTMLButtonElement>('#btn-mode-free');
    this.btnStart = this.mustQuery<HTMLButtonElement>('#btn-start');
    this.btnStartLabel = this.mustQuery<HTMLSpanElement>('[data-hm="btn-start-label"]');
    this.menuModeHint = this.mustQuery<HTMLSpanElement>('[data-hm="menu-mode-hint"]');
    this.menuTopModeChip = this.mustQuery<HTMLSpanElement>('[data-hm="menu-top-mode"]');
    this.btnMenuGuideTop = this.mustQuery<HTMLButtonElement>('#btn-menu-guide-top');
    this.btnMenuSettingsTop = this.mustQuery<HTMLButtonElement>('#btn-menu-settings-top');
    this.btnMenuGuide = this.mustQuery<HTMLButtonElement>('#btn-menu-guide');
    this.btnMenuMute = this.mustQuery<HTMLButtonElement>('#btn-menu-mute');
    this.btnMenuTouch = this.mustQuery<HTMLButtonElement>('#btn-menu-touch');
    this.btnMenuTouchLabel = this.mustQuery<HTMLSpanElement>('[data-hm="menu-touch-label"]');
    this.menuGuideModal = this.mustQuery<HTMLDivElement>('#menu-guide-modal');
    this.btnGuideClose = this.mustQuery<HTMLButtonElement>('#btn-guide-close');
    this.menuSettingsModal = this.mustQuery<HTMLDivElement>('#menu-settings-modal');
    this.btnSettingsClose = this.mustQuery<HTMLButtonElement>('#btn-settings-close');
    this.menuSensitivitySlider = this.mustQuery<HTMLInputElement>('#slider-menu-sensitivity');
    this.menuSensitivityValue = this.mustQuery<HTMLSpanElement>('[data-hm="menu-sensitivity-value"]');
    this.menuAutoAccelBtn = this.mustQuery<HTMLButtonElement>('#btn-menu-auto-accel');
    this.menuShowFpsBtn = this.mustQuery<HTMLButtonElement>('#btn-menu-show-fps');
    this.menuQualityButtons = Array.from(
      this.menuSettingsModal.querySelectorAll<HTMLButtonElement>('[data-quality]'),
    );
    this.menuSensPresetButtons = Array.from(
      this.menuSettingsModal.querySelectorAll<HTMLButtonElement>('[data-sens-preset]'),
    );
    this.fpsPill = this.mustQuery<HTMLDivElement>('[data-hm="fps-pill"]');

    // Co-op / Versus modal & HUD queries
    this.coopModal = this.mustQuery<HTMLDivElement>('#menu-coop-modal');
    this.btnCoopClose = this.mustQuery<HTMLButtonElement>('#btn-coop-close');
    this.coopPreView = this.mustQuery<HTMLDivElement>('[data-hm="coop-pre-view"]');
    this.coopLobbyView = this.mustQuery<HTMLDivElement>('[data-hm="coop-lobby-view"]');
    this.btnChannelWs = this.mustQuery<HTMLButtonElement>('#btn-channel-ws');
    this.btnChannelP2P = this.mustQuery<HTMLButtonElement>('#btn-channel-p2p');
    this.coopFallbackBanner = this.mustQuery<HTMLDivElement>('[data-hm="coop-fallback-banner"]');
    this.coopChannelWsPane = this.mustQuery<HTMLDivElement>('[data-hm="coop-channel-ws"]');
    this.coopChannelP2PPane = this.mustQuery<HTMLDivElement>('[data-hm="coop-channel-p2p"]');
    this.coopP2PIdleBox = this.mustQuery<HTMLDivElement>('[data-hm="coop-p2p-idle"]');
    this.coopP2PHostBox = this.mustQuery<HTMLDivElement>('[data-hm="coop-p2p-host"]');
    this.coopP2PGuestBox = this.mustQuery<HTMLDivElement>('[data-hm="coop-p2p-guest"]');
    this.btnPreModeCoop = this.mustQuery<HTMLButtonElement>('#btn-pre-mode-coop');
    this.btnPreModeVersus = this.mustQuery<HTMLButtonElement>('#btn-pre-mode-versus');
    this.coopNameInput = this.mustQuery<HTMLInputElement>('#coop-name-input');
    this.coopCodeInput = this.mustQuery<HTMLInputElement>('#coop-code-input');
    this.coopVoiceAttractsCreate = this.mustQuery<HTMLInputElement>('#coop-voice-attracts-create');
    this.btnCoopCreate = this.mustQuery<HTMLButtonElement>('#btn-coop-create');
    this.btnCoopJoin = this.mustQuery<HTMLButtonElement>('#btn-coop-join');
    this.btnP2PCreate = this.mustQuery<HTMLButtonElement>('#btn-p2p-create');
    this.coopP2POfferInput = this.mustQuery<HTMLTextAreaElement>('#coop-p2p-offer-input');
    this.btnP2PJoin = this.mustQuery<HTMLButtonElement>('#btn-p2p-join');
    this.coopP2POfferOutput = this.mustQuery<HTMLTextAreaElement>('#coop-p2p-offer-output');
    this.btnP2PCopyOffer = this.mustQuery<HTMLButtonElement>('#btn-p2p-copy-offer');
    this.btnP2PCopyOfferLink = this.mustQuery<HTMLButtonElement>('#btn-p2p-copy-offer-link');
    this.coopP2PAnswerInput = this.mustQuery<HTMLTextAreaElement>('#coop-p2p-answer-input');
    this.btnP2PAcceptAnswer = this.mustQuery<HTMLButtonElement>('#btn-p2p-accept-answer');
    this.btnP2PCancelHost = this.mustQuery<HTMLButtonElement>('#btn-p2p-cancel-host');
    this.coopP2PAnswerOutput = this.mustQuery<HTMLTextAreaElement>('#coop-p2p-answer-output');
    this.btnP2PCopyAnswer = this.mustQuery<HTMLButtonElement>('#btn-p2p-copy-answer');
    this.btnP2PCancelGuest = this.mustQuery<HTMLButtonElement>('#btn-p2p-cancel-guest');
    this.coopModalError = this.mustQuery<HTMLDivElement>('[data-hm="coop-modal-error"]');
    this.coopRoomChannelTag = this.mustQuery<HTMLSpanElement>('[data-hm="coop-room-channel-tag"]');
    this.coopRoomCodeEl = this.mustQuery<HTMLElement>('[data-hm="coop-room-code"]');
    this.coopPingEl = this.mustQuery<HTMLElement>('[data-hm="coop-ping"]');
    this.btnCoopCopyLink = this.mustQuery<HTMLButtonElement>('#btn-coop-copy-link');
    this.btnLobbyModeCoop = this.mustQuery<HTMLButtonElement>('#btn-lobby-mode-coop');
    this.btnLobbyModeVersus = this.mustQuery<HTMLButtonElement>('#btn-lobby-mode-versus');
    this.btnLobbySwapRoles = this.mustQuery<HTMLButtonElement>('#btn-lobby-swap-roles');
    this.coopMembersList = this.mustQuery<HTMLDivElement>('[data-hm="coop-members-list"]');
    this.btnCoopLobbyMic = this.mustQuery<HTMLButtonElement>('#btn-coop-lobby-mic');
    this.coopLobbyMicBar = this.mustQuery<HTMLDivElement>('[data-hm="coop-lobby-mic-bar"]');
    this.coopLobbyRemoteMicBar = this.mustQuery<HTMLDivElement>('[data-hm="coop-lobby-remote-bar"]');
    this.coopLobbyVoiceStatus = this.mustQuery<HTMLSpanElement>('[data-hm="coop-lobby-voice-status"]');
    this.btnCoopLobbyVoiceMode = this.mustQuery<HTMLButtonElement>('#btn-coop-lobby-voice-mode');
    this.coopVoiceAttractsRoom = this.mustQuery<HTMLInputElement>('#coop-voice-attracts-room');
    this.btnCoopStartMatch = this.mustQuery<HTMLButtonElement>('#btn-coop-start-match');
    this.coopGuestWaitNote = this.mustQuery<HTMLDivElement>('[data-hm="coop-guest-wait"]');
    this.btnCoopLeave = this.mustQuery<HTMLButtonElement>('#btn-coop-leave');

    this.coopHudPanel = this.mustQuery<HTMLDivElement>('.hm-coop-panel');
    this.coopHudTeammateName = this.mustQuery<HTMLSpanElement>('[data-hm="coop-hud-name"]');
    this.coopHudTeammateLoc = this.mustQuery<HTMLSpanElement>('[data-hm="coop-hud-loc"]');
    this.coopHudTeammateDot = this.mustQuery<HTMLSpanElement>('[data-hm="coop-hud-dot"]');
    this.coopHudRoomChip = this.mustQuery<HTMLSpanElement>('[data-hm="coop-hud-room"]');
    this.btnHudMic = this.mustQuery<HTMLButtonElement>('#btn-hud-mic');
    this.hudMicBar = this.mustQuery<HTMLDivElement>('[data-hm="hud-mic-bar"]');
    this.btnHudVoiceMode = this.mustQuery<HTMLButtonElement>('#btn-hud-voice-mode');
    this.btnHudPing = this.mustQuery<HTMLButtonElement>('#btn-hud-ping');
    this.downedBanner = this.mustQuery<HTMLDivElement>('.hm-downed-banner');
    this.downedBannerHint = this.mustQuery<HTMLSpanElement>('[data-hm="downed-hint"]');
    this.downedBannerTimer = this.mustQuery<HTMLElement>('[data-hm="downed-timer"]');
    this.headstartBanner = this.mustQuery<HTMLDivElement>('.hm-headstart-banner');
    this.headstartBannerText = this.mustQuery<HTMLSpanElement>('[data-hm="headstart-text"]');

    this.pauseSubEl = this.mustQuery<HTMLElement>('[data-hm="pause-sub"]');
    this.sensitivitySlider = this.mustQuery<HTMLInputElement>('#slider-sensitivity');
    this.sensitivityValue = this.mustQuery<HTMLSpanElement>('[data-hm="sensitivity-value"]');
    this.pauseSensPresetButtons = Array.from(
      this.pauseScreen.querySelectorAll<HTMLButtonElement>('[data-sens-preset]'),
    );
    this.pauseAutoAccelBtn = this.mustQuery<HTMLButtonElement>('#btn-pause-auto-accel');
    this.pauseQualityButtons = Array.from(
      this.pauseScreen.querySelectorAll<HTMLButtonElement>('[data-quality]'),
    );
    this.pauseShowFpsBtn = this.mustQuery<HTMLButtonElement>('#btn-pause-show-fps');
    this.muteButton = this.mustQuery<HTMLButtonElement>('#btn-mute');
    this.touchToggleButton = this.mustQuery<HTMLButtonElement>('#btn-touch-toggle');
    this.modeSwitchPauseButton = this.mustQuery<HTMLButtonElement>('#btn-mode-switch-pause');

    this.touchLayer = this.mustQuery<HTMLDivElement>('#touch-controls-layer');
    this.touchLookZone = this.mustQuery<HTMLDivElement>('#touch-look-zone');
    this.touchJoystick = this.mustQuery<HTMLDivElement>('#touch-joystick');
    this.touchJoystickKnob = this.mustQuery<HTMLDivElement>('#touch-joystick-knob');
    this.btnTouchPause = this.mustQuery<HTMLButtonElement>('#btn-touch-pause');
    this.btnTouchInteract = this.mustQuery<HTMLButtonElement>('#btn-touch-interact');
    this.touchInteractLabel = this.mustQuery<HTMLSpanElement>(
      '[data-hm="touch-interact-label"]',
    );
    this.btnTouchSprint = this.mustQuery<HTMLButtonElement>('#btn-touch-sprint');
    this.btnTouchCrouch = this.mustQuery<HTMLButtonElement>('#btn-touch-crouch');
    this.btnTouchFlashlight = this.mustQuery<HTMLButtonElement>('#btn-touch-flashlight');
    this.touchFlashlightLabel = this.mustQuery<HTMLSpanElement>(
      '[data-hm="touch-flashlight-label"]',
    );
    this.btnTouchDrop = this.mustQuery<HTMLButtonElement>('#btn-touch-drop');
    this.touchDropLabel = this.mustQuery<HTMLSpanElement>('[data-hm="touch-drop-label"]');

    this.deathEyebrowEl = this.mustQuery<HTMLElement>('[data-hm="death-eyebrow"]');
    this.deathTitleEl = this.mustQuery<HTMLElement>('[data-hm="death-title"]');
    this.deathCauseEl = this.mustQuery<HTMLElement>('[data-hm="death-cause"]');
    this.deathTimeVal = this.mustQuery<HTMLElement>('[data-hm="death-time"]');
    this.deathLocksVal = this.mustQuery<HTMLElement>('[data-hm="death-locks"]');
    this.deathSpottedVal = this.mustQuery<HTMLElement>('[data-hm="death-spotted"]');
    this.btnRestartDeath = this.mustQuery<HTMLButtonElement>('#btn-restart-death');
    this.btnTryFreeDeath = this.mustQuery<HTMLButtonElement>('#btn-try-free-death');
    this.winEyebrowEl = this.mustQuery<HTMLElement>('[data-hm="win-eyebrow"]');
    this.winTitleEl = this.mustQuery<HTMLElement>('[data-hm="win-title"]');
    this.winDescEl = this.mustQuery<HTMLElement>('[data-hm="win-desc"]');
    this.winTimeVal = this.mustQuery<HTMLElement>('[data-hm="win-time"]');
    this.winSpottedVal = this.mustQuery<HTMLElement>('[data-hm="win-spotted"]');
    this.winLocksVal = this.mustQuery<HTMLElement>('[data-hm="win-locks"]');
    this.btnRestartWin = this.mustQuery<HTMLButtonElement>('#btn-restart-win');
    this.btnTryStandardWin = this.mustQuery<HTMLButtonElement>('#btn-try-standard-win');

    // Restore persisted player nickname & auto-fill invite room code (?room=XXXX) or P2P token (?p2p=HMO...)
    try {
      const savedName = window.localStorage.getItem('hm_player_name');
      if (savedName) this.coopNameInput.value = savedName.slice(0, 12);
    } catch {
      // Ignore storage errors
    }

    this.bindEvents();
    this.syncMenuModeSelection();
    this.syncPreRoomMatchMode();
    this.applyPhaseVisibility('menu');
    this.setTouchMode(detectInitialTouchMode());

    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const inviteP2P = params.get('p2p');
      const inviteRoom = params.get('room');
      if (inviteP2P && inviteP2P.trim().length > 10) {
        this.coopP2POfferInput.value = inviteP2P.trim();
        this.selectedMenuMode = 'coop';
        this.syncMenuModeSelection();
        this.setCoopModalOpen(true);
      } else if (inviteRoom && inviteRoom.trim().length >= 3) {
        this.coopCodeInput.value = inviteRoom.trim().toUpperCase().slice(0, 6);
        this.selectedMenuMode = 'coop';
        this.syncMenuModeSelection();
        this.setCoopModalOpen(true);
      }
    }
  }

  public setTouchMode(enabled: boolean): void {
    const next = Boolean(enabled);
    const changed = this.touchMode !== next;
    this.touchMode = next;
    this.cachedJoystickRect = null;
    this.root.classList.toggle('is-touch-mode', next);
    this.btnHudMic.title = next ? '切换麦克风' : '切换麦克风 (V)';
    this.btnHudVoiceMode.title = next ? '切换 3D 近距空间语音 / 全图对讲' : '切换 3D 近距空间语音 / 全图对讲 (B)';
    this.btnHudPing.title = next ? '发送位置集合信号' : '发送位置集合信号 (Q)';
    this.syncTouchToggleButton();
    this.syncTouchLayerVisibility();
    this.pointerPill.classList.toggle(
      'is-visible',
      this.currentPhase === 'playing' && !this.lastPointerLocked && !this.touchMode,
    );
    if (!next) {
      this.resetTouchInputs();
    }
    if (changed) {
      this.callbacks.onTouchModeChange?.(next);
    }
  }

  public setLandscapeStage(forcedLandscape: boolean, stageWidth: number, stageHeight: number): void {
    this.forcedLandscape = forcedLandscape;
    this.stageWidth = Math.max(320, stageWidth);
    this.cachedJoystickRect = null;
    const useCompactLandscape = forcedLandscape || (stageWidth > stageHeight && stageHeight <= 560);
    this.root.classList.toggle('is-landscape-stage', useCompactLandscape);
  }

  public isTouchMode(): boolean {
    return this.touchMode;
  }

  public update(state: HUDStateSnapshot): void {
    this.currentSensitivity = clamp(state.sensitivity, 0.4, 3.0);
    this.currentTouchAutoAccel = state.touchAutoAccel;
    this.currentShowFps = state.showFps;
    this.root.classList.toggle('is-low-quality', state.graphicsQuality === 'low');

    this.fpsPill.classList.toggle('is-visible', state.showFps);
    if (state.showFps) {
      const qShort =
        state.graphicsQuality === 'low' ? '流畅' : state.graphicsQuality === 'medium' ? '均衡' : '高清';
      const fpsText = `${state.fps} FPS · ${qShort}`;
      if (this.fpsPill.textContent !== fpsText) {
        this.fpsPill.textContent = fpsText;
      }
      this.fpsPill.classList.toggle('is-slow', state.fps < 42);
    }

    this.syncSettingsControls(state);

    this.lastPointerLocked = state.pointerLocked;
    this.lastIsHiding = state.isHiding;
    this.lastIsCrouching = state.isCrouching;

    const prevPhase = this.currentPhase;
    if (prevPhase !== state.phase) {
      this.applyPhaseVisibility(state.phase);
      if (state.phase === 'dying') {
        this.activateJumpScareVisual(false);
      } else if (state.phase === 'dead' || state.phase === 'menu' || state.phase === 'escaped') {
        this.clearJumpScare();
      }
    }

    const coopBoltNeeded = Boolean(state.coopBoltRequired);
    const totalMainLocks = coopBoltNeeded ? 4 : 3;
    const locksCleared =
      (state.locks.shutterOpen ? 1 : 0) +
      (state.locks.chainCut ? 1 : 0) +
      (state.locks.mainUnlocked ? 1 : 0) +
      (coopBoltNeeded && state.locks.coopBoltReleased ? 1 : 0);
    const sewer = state.sewerState;
    const sewerStepsCleared =
      (sewer?.steamCleared ? 1 : 0) +
      (sewer?.gateUnlocked ? 1 : 0) +
      (sewer?.grateBroken ? 1 : 0);
    const inBasement = state.floor === 0;

    const isPlaying = state.phase === 'playing';

    // 1v1 Human Stalker weapon-stun purple blur overlay
    const stunnedRem = state.localStunnedRemaining ?? 0;
    this.stunOverlay.classList.toggle('is-active', isPlaying && stunnedRem > 0.05);

    // Update ambient hiding & danger overlays during gameplay
    const showWardrobe = isPlaying && state.isHiding && state.hidingType === 'wardrobe';
    const showBedHide = isPlaying && state.isHiding && state.hidingType === 'bed';
    const showUnderHide =
      isPlaying &&
      state.isHiding &&
      (state.hidingType === 'under_furniture' || state.hidingType === 'bed');
    const lockMoveHide = showWardrobe || showBedHide;
    this.lastIsWardrobeHiding = lockMoveHide;
    this.wardrobeOverlay.classList.toggle('is-active', showWardrobe);
    this.underHideOverlay.classList.toggle('is-active', showUnderHide);

    if (lockMoveHide) {
      this.resetJoystick();
    }
    this.touchJoystick.classList.toggle('is-disabled', lockMoveHide);

    if (this.lastMenuMuted !== state.muted) {
      this.lastMenuMuted = state.muted;
      this.btnMenuMute.innerHTML = state.muted
        ? MENU_SVG_ICONS.soundOff
        : MENU_SVG_ICONS.soundOn;
      this.btnMenuMute.classList.toggle('is-muted', state.muted);
      this.btnMenuMute.setAttribute('aria-pressed', String(state.muted));
      this.btnMenuMute.title = state.muted ? '已静音（点击开启音效）' : '点击静音';
    }

    if ((!isPlaying || state.isHiding || state.isCrouching) && this.touchSprintActive) {
      this.setTouchSprint(false);
    }

    this.currentMode = state.mode;
    const isFreeMode = state.mode === 'free';
    const isCoopMode = state.mode === 'coop';
    const isVersusMode = state.mode === 'versus';
    const isMultiplayer = isCoopMode || isVersusMode;
    const localVersusRole = state.coop?.localVersusRole ?? null;
    const isStalkerRole = isVersusMode && localVersusRole === 'stalker';
    this.isLocalStalker = isStalkerRole;
    this.root.classList.toggle('is-versus-stalker', isStalkerRole && (isPlaying || state.phase === 'paused'));

    this.modeBadge.classList.toggle('is-visible', isFreeMode || isCoopMode || isVersusMode);
    this.modeBadge.classList.toggle('is-coop', isCoopMode || (isVersusMode && !isStalkerRole));
    this.modeBadge.classList.toggle('is-stalker', isStalkerRole);
    const modeBadgeText = isStalkerRole
      ? '1v1·追猎者'
      : isVersusMode
        ? '1v1·逃生者'
        : isCoopMode
          ? '双人联机'
          : '自由';
    if (this.modeBadge.textContent !== modeBadgeText) {
      this.modeBadge.textContent = modeBadgeText;
    }

    const checklistHeading = isStalkerRole ? '逃生者破锁进度' : '大门三道封锁';
    if (this.checklistTitle.textContent !== checklistHeading) {
      this.checklistTitle.textContent = checklistHeading;
    }

    if (isPlaying && !isFreeMode && !isStalkerRole) {
      const floorGap =
        state.stalkerFloor !== undefined ? Math.abs(state.stalkerFloor - state.floor) : 0;
      const effectiveThreatDist = state.stalkerDistance + floorGap * 5.0;
      const distDanger =
        effectiveThreatDist < 12 ? clamp((12 - effectiveThreatDist) / 9.2, 0, 1) : 0;
      const inChase = state.stalkerState === 'chase' || state.stalkerState === 'attacking';
      const danger = inChase ? Math.max(distDanger, 0.58) : distDanger;
      const dangerStr = (Math.round(danger * 50) / 50).toFixed(2);
      this.dangerVignette.classList.toggle('is-active', danger > 0.01);
      this.dangerVignette.classList.toggle('is-chase', inChase);
      if (this.lastDangerStr !== dangerStr) {
        this.lastDangerStr = dangerStr;
        this.dangerVignette.style.setProperty('--hm-danger', dangerStr);
      }
    } else {
      this.dangerVignette.classList.remove('is-active', 'is-chase');
      if (this.lastDangerStr !== '0') {
        this.lastDangerStr = '0';
        this.dangerVignette.style.setProperty('--hm-danger', '0');
      }
    }

    // Update In-Game HUD elements when playing or paused
    if (isPlaying || state.phase === 'paused') {
      // Floor & room (supports B1 / 1F / 2F / 3F)
      const floorText = formatFloorLabel(state.floor);
      if (this.floorBadge.textContent !== floorText) {
        this.floorBadge.textContent = floorText;
      }
      const cleanRoom = stripFloorPrefix(state.roomName, state.floor);
      if (this.roomLabel.textContent !== cleanRoom) {
        this.roomLabel.textContent = cleanRoom;
      }

      // Tri-Ending Escape Checklist (auto-surfaces B1 Sewer on B1, Backyard Gate in Courtyard, Main Exit inside!)
      const courtyard = state.courtyardState;
      const courtyardStepsCleared = courtyard
        ? Number(courtyard.barBroken) + Number(courtyard.winchRaised) + Number(courtyard.gateUnlocked)
        : 0;
      const inBackyard =
        state.floor === 1 &&
        (state.roomName.includes('后院') ||
          state.roomName.includes('花房') ||
          state.roomName.includes('工具棚'));

      const countText = inBasement
        ? `暗渠 ${sewerStepsCleared}/3`
        : inBackyard
          ? `后院 ${courtyardStepsCleared}/3`
          : `${locksCleared} / ${totalMainLocks}`;
      if (this.locksCount.textContent !== countText) {
        this.locksCount.textContent = countText;
      }

      const chip1Done = inBasement
        ? Boolean(sewer?.steamCleared)
        : inBackyard
          ? Boolean(courtyard?.barBroken)
          : state.locks.shutterOpen;
      const chip2Done = inBasement
        ? Boolean(sewer?.gateUnlocked)
        : inBackyard
          ? Boolean(courtyard?.winchRaised)
          : state.locks.chainCut;
      const chip3Done = inBasement
        ? Boolean(sewer?.grateBroken)
        : inBackyard
          ? Boolean(courtyard?.gateUnlocked)
          : state.locks.mainUnlocked;
      const chip1Txt = inBasement ? '蒸汽' : inBackyard ? '横梁' : '电闸';
      const chip2Txt = inBasement ? '铁栅' : inBackyard ? '绞盘' : '铁链';
      const chip3Txt = inBasement
        ? '铁网'
        : inBackyard
          ? '铁锁'
          : coopBoltNeeded && !state.locks.coopBoltReleased
            ? '主锁·总栓'
            : '主锁';

      if (this.lockShutterChip.textContent !== chip1Txt) this.lockShutterChip.textContent = chip1Txt;
      if (this.lockChainChip.textContent !== chip2Txt) this.lockChainChip.textContent = chip2Txt;
      if (this.lockMainChip.textContent !== chip3Txt) this.lockMainChip.textContent = chip3Txt;

      this.lockShutterRow.classList.toggle('is-done', state.locks.shutterOpen);
      this.lockShutterRow.classList.toggle(
        'is-progress',
        !state.locks.shutterOpen && state.fuseInstalled,
      );
      this.lockShutterChip.classList.toggle('is-done', chip1Done);
      this.lockShutterChip.classList.toggle(
        'is-progress',
        !inBasement && !state.locks.shutterOpen && state.fuseInstalled,
      );
      const shutterNote = state.locks.shutterOpen
        ? '已升起'
        : (state.breakerDelayRemaining ?? 0) > 0
          ? `充能中 ${(state.breakerDelayRemaining ?? 0).toFixed(1)}s`
          : state.fuseInstalled
            ? '已装保险丝·待拉闸'
            : '需3F通电';
      if (this.lockShutterNote.textContent !== shutterNote) {
        this.lockShutterNote.textContent = shutterNote;
      }

      this.lockChainRow.classList.toggle('is-done', state.locks.chainCut);
      this.lockChainChip.classList.toggle('is-done', chip2Done);
      const chainNote = state.locks.chainCut ? '已剪断' : '需断线钳';
      if (this.lockChainNote.textContent !== chainNote) {
        this.lockChainNote.textContent = chainNote;
      }

      this.lockMainRow.classList.toggle('is-done', state.locks.mainUnlocked);
      this.lockMainRow.classList.toggle(
        'is-progress',
        !state.locks.mainUnlocked && state.crateOpened,
      );
      this.lockMainChip.classList.toggle('is-done', chip3Done);
      this.lockMainChip.classList.toggle(
        'is-progress',
        !inBasement && !state.locks.mainUnlocked && state.crateOpened,
      );
      const mainNote = state.locks.mainUnlocked
        ? coopBoltNeeded && !state.locks.coopBoltReleased
          ? '待关B1总阀'
          : '已开锁'
        : state.crateOpened
          ? '木箱已撬开'
          : '需大门钥匙';
      if (this.lockMainNote.textContent !== mainNote) {
        this.lockMainNote.textContent = mainNote;
      }

      // Expanded B1 Second Ending row
      this.lockSewerRow.classList.toggle('is-done', sewerStepsCleared >= 3);
      this.lockSewerRow.classList.toggle('is-progress', sewerStepsCleared > 0 && sewerStepsCleared < 3);
      const sewerNote = !sewer
        ? 'B1 关阀→开栅→破网'
        : sewer.grateBroken
          ? '铁网已破·可钻出逃生'
          : sewer.gateUnlocked
            ? '需撬棍/断线钳破网'
            : sewer.steamCleared
              ? '蒸汽已清·需地牢钥匙'
              : '需B1手轮关蒸汽';
      if (this.lockSewerNote.textContent !== sewerNote) {
        this.lockSewerNote.textContent = sewerNote;
      }

      // Pointer-Lock reminder pill (hidden whenever touchMode is enabled)
      this.pointerPill.classList.toggle(
        'is-visible',
        isPlaying && !state.pointerLocked && !this.touchMode,
      );

      // Center crosshair & interact prompt
      const target = isPlaying ? state.target : null;
      this.crosshairEl.classList.toggle('has-target', target !== null);
      this.crosshairEl.classList.toggle('is-blocked', target !== null && !target.canAct);

      if (target) {
        this.interactPrompt.classList.add('is-visible');
        this.interactPrompt.classList.toggle('is-blocked', !target.canAct);
        const displayLabel = this.touchMode ? adaptCopyForTouch(target.label) : target.label;
        if (this.interactLabel.textContent !== displayLabel) {
          this.interactLabel.textContent = displayLabel;
        }
        const rawSub = target.sublabel ?? '';
        const sub = this.touchMode ? adaptCopyForTouch(rawSub) : rawSub;
        if (this.interactSublabel.textContent !== sub) {
          this.interactSublabel.textContent = sub;
        }
        this.interactSublabel.classList.toggle('is-empty', sub.length === 0);
      } else {
        this.interactPrompt.classList.remove('is-visible', 'is-blocked');
        if (this.interactLabel.textContent) {
          this.interactLabel.textContent = '';
        }
        if (this.interactSublabel.textContent) {
          this.interactSublabel.textContent = '';
        }
      }

      // Touch Action Cluster dynamic labels & state highlights
      const selectedWeaponItem =
        !isStalkerRole && isWeaponItem(state.inventory.selectedItem)
          ? state.inventory.selectedItem
          : null;
      const selectedAlarmItem = !isStalkerRole && state.inventory.selectedItem === 'alarm_clock';
      this.lastHasInteractTarget = target !== null;
      this.lastSelectedWeapon = selectedWeaponItem !== null || selectedAlarmItem;
      const touchInteractText =
        !target && selectedWeaponItem
          ? '开火'
          : !target && selectedAlarmItem
            ? '放闹钟'
            : getTouchInteractLabel(target);
      if (this.touchInteractLabel.textContent !== touchInteractText) {
        this.touchInteractLabel.textContent = touchInteractText;
      }
      this.btnTouchInteract.classList.toggle('is-ready', Boolean(target?.canAct));
      this.btnTouchInteract.classList.toggle(
        'is-weapon-ready',
        !target && Boolean(selectedWeaponItem || selectedAlarmItem),
      );
      this.btnTouchInteract.classList.toggle('is-blocked', Boolean(target && !target.canAct));

      this.btnTouchCrouch.classList.toggle('is-active', state.isCrouching);
      const crouchPressedStr = String(state.isCrouching);
      if (this.lastTouchCrouchPressed !== crouchPressedStr) {
        this.lastTouchCrouchPressed = crouchPressedStr;
        this.btnTouchCrouch.setAttribute('aria-pressed', crouchPressedStr);
      }

      // Flashlight removed in Stage 4 cold-pale lighting mode: button only appears as Slash in 1v1 Stalker mode!
      const touchFlashText = '斩击';
      if (this.touchFlashlightLabel.textContent !== touchFlashText) {
        this.touchFlashlightLabel.textContent = touchFlashText;
      }
      this.btnTouchFlashlight.classList.toggle(
        'is-active',
        isStalkerRole && (state.coop?.stalkerAttackCooldown ?? 0) <= 0,
      );
      const flashPressedStr = 'false';
      if (this.lastTouchFlashPressed !== flashPressedStr) {
        this.lastTouchFlashPressed = flashPressedStr;
        this.btnTouchFlashlight.setAttribute('aria-pressed', flashPressedStr);
      }

      const touchDropText = isStalkerRole ? '直觉' : '丢弃';
      if (this.touchDropLabel.textContent !== touchDropText) {
        this.touchDropLabel.textContent = touchDropText;
      }
      const hasSelectedItem = state.inventory.selectedItem !== null;
      const senseReady = (state.coop?.stalkerSenseCooldown ?? 0) <= 0;
      this.btnTouchDrop.classList.toggle('is-ready', isStalkerRole ? senseReady : hasSelectedItem);
      this.btnTouchDrop.classList.toggle('is-empty', isStalkerRole ? !senseReady : !hasSelectedItem);

      // Vitals: Stamina (quantized dirty-check avoids redundant 60Hz style recalcs)
      const staminaPct =
        state.maxStamina > 0 ? clamp((state.stamina / state.maxStamina) * 100, 0, 100) : 0;
      const staminaWidth = `${(Math.round(staminaPct * 2) / 2).toFixed(1)}%`;
      if (this.lastStaminaWidth !== staminaWidth) {
        this.lastStaminaWidth = staminaWidth;
        this.staminaFill.style.width = staminaWidth;
      }
      this.staminaWrap.classList.toggle('is-low', staminaPct < 25);
      this.staminaWrap.classList.toggle('is-warn', staminaPct >= 25 && staminaPct < 45);

      // Posture badge
      let postureText = this.touchMode ? '站立' : '[C] 站立';
      let postureMode = 'stand';
      if (isStalkerRole) {
        const hs = state.coop?.versusHeadstartRemaining ?? 0;
        postureText = hs > 0 ? `出动倒计时 ${Math.ceil(hs)}s` : '追猎者 · 猎杀中';
        postureMode = 'stalker';
      } else if (state.isHiding) {
        postureText =
          state.hidingType === 'wardrobe'
            ? '躲藏中·衣柜'
            : state.hidingType === 'bed'
              ? '躲藏中·床底'
              : '躲藏中·隐蔽处';
        postureMode = 'hiding';
      } else if (state.isCrouching) {
        postureText = this.touchMode ? '蹲伏静音' : '[C] 蹲伏静音';
        postureMode = 'crouch';
      }
      if (this.postureBadge.textContent !== postureText) {
        this.postureBadge.textContent = postureText;
      }
      if (this.postureBadge.dataset.mode !== postureMode) {
        this.postureBadge.dataset.mode = postureMode;
      }

      // Flashlight badge removed in Stage 4 (only shown as predatory dark-vision in 1v1 Stalker mode)
      this.flashlightBadge.hidden = !isStalkerRole;
      if (isStalkerRole) {
        const flashText = '冷雾暗视: 常开';
        if (this.flashlightBadge.textContent !== flashText) {
          this.flashlightBadge.textContent = flashText;
        }
        this.flashlightBadge.classList.add('is-on');
      }

      // Stalker bottom action bar vs Survivor inventory bar
      this.inventoryWrap.classList.toggle('is-hidden', isStalkerRole);
      this.stalkerActionBar.classList.toggle('is-visible', isStalkerRole);
      if (isStalkerRole && state.coop) {
        const atkCd = state.coop.stalkerAttackCooldown;
        const atkText =
          atkCd > 0.05 ? `[左键/空格] 斩击冷却 ${atkCd.toFixed(1)}s` : '[左键/空格] 挥刀斩击 · 就绪';
        if (this.stalkerAttackChip.textContent !== atkText) {
          this.stalkerAttackChip.textContent = atkText;
        }
        this.stalkerAttackChip.classList.toggle('is-ready', atkCd <= 0.05);

        const senseCd = state.coop.stalkerSenseCooldown;
        const senseText =
          senseCd > 0.05 ? `[R] 猎手直觉 ${Math.ceil(senseCd)}s` : '[R] 猎手直觉 · 就绪';
        if (this.stalkerSenseChip.textContent !== senseText) {
          this.stalkerSenseChip.textContent = senseText;
        }
        this.stalkerSenseChip.classList.toggle('is-ready', senseCd <= 0.05);
      }

      // Noise wave indicator (dirty-checked to avoid 60Hz compositor updates when quiet)
      const noise = clamp(state.noiseAlertLevel, 0, 1);
      const isNoisy = noise > 0.06;
      this.noiseIndicator.classList.toggle('is-active', isNoisy);
      this.noiseIndicator.classList.toggle('is-loud', noise > 0.52);
      const noiseQuant = Math.round(noise * 20) / 20;
      const noiseKey = noiseQuant.toFixed(2);
      if (this.lastNoiseKey !== noiseKey) {
        this.lastNoiseKey = noiseKey;
        const heights = [
          clamp(0.22 + noiseQuant * 0.78, 0.22, 1),
          clamp(0.28 + noiseQuant * 0.92, 0.28, 1),
          clamp(0.2 + noiseQuant * 0.72, 0.2, 1),
        ];
        for (let i = 0; i < this.noiseBars.length; i++) {
          this.noiseBars[i].style.transform = `scaleY(${heights[i].toFixed(2)})`;
        }
      }

      // 4-Slot Inventory Bar (Slots 1-3 = Puzzle/Tactical Tools, Slot 4 = Dedicated Weapon Slot)
      const ammoMap = state.inventory.weaponAmmo;
      for (let i = 0; i < 4; i++) {
        const slotRef = this.slots[i];
        const itemId = state.inventory.slots[i];
        const isSelected = state.inventory.selectedIndex === i;
        slotRef.button.classList.toggle('is-selected', isSelected);
        slotRef.button.classList.toggle('has-item', itemId !== null);

        if (slotRef.renderedItem !== itemId) {
          slotRef.renderedItem = itemId;
          if (itemId) {
            const meta = ITEM_METADATA[itemId];
            slotRef.icon.innerHTML = ITEM_SVG_ICONS[itemId];
            slotRef.icon.style.color = itemColorHex(itemId);
            slotRef.name.textContent = meta.name;
          } else {
            slotRef.icon.innerHTML = '';
            slotRef.icon.style.color = '';
            slotRef.name.textContent = i === 3 ? '武器槽' : '空';
          }
        }
        if (itemId && isWeaponItem(itemId) && ammoMap) {
          const ammo = ammoMap[itemId] ?? 0;
          const label = `${ITEM_METADATA[itemId].name}·${ammo}发`;
          if (slotRef.name.textContent !== label) {
            slotRef.name.textContent = label;
          }
        }
      }

      const selectedItem = state.inventory.selectedItem;
      if (selectedItem) {
        const isWep = isWeaponItem(selectedItem);
        const isAlarm = selectedItem === 'alarm_clock';
        const desc = isWep
          ? this.touchMode
            ? `${ITEM_METADATA[selectedItem].shortDesc} · 点击「开火」射击`
            : `${ITEM_METADATA[selectedItem].shortDesc} · [左键/空格] 开火`
          : isAlarm
            ? this.touchMode
              ? '3秒后响铃 8 秒引开追猎者 · 点击「放闹钟」投放'
              : '3秒后响铃 8 秒引开追猎者 · [左键/空格] 投放'
            : ITEM_METADATA[selectedItem].shortDesc;
        if (this.selectedDesc.textContent !== desc) {
          this.selectedDesc.textContent = desc;
        }
        const dropText = isWep
          ? this.touchMode
            ? '点击丢弃武器'
            : '[G] 丢弃武器'
          : this.touchMode
            ? '点击丢弃引怪'
            : '[G] 丢弃引怪';
        if (this.dropHint.textContent !== dropText) {
          this.dropHint.textContent = dropText;
        }
        this.selectedHintWrap.classList.add('is-visible');
        this.dropHint.classList.add('is-visible');
      } else {
        this.selectedHintWrap.classList.remove('is-visible');
        this.dropHint.classList.remove('is-visible');
        if (this.selectedDesc.textContent) {
          this.selectedDesc.textContent = '';
        }
        if (this.dropHint.textContent) {
          this.dropHint.textContent = '';
        }
      }
    }

    // Update Pause Controls
    if (state.phase === 'paused') {
      const muteText = state.muted ? '音效：静音' : '音效：开启';
      if (this.muteButton.textContent !== muteText) {
        this.muteButton.textContent = muteText;
      }
      this.muteButton.classList.toggle('is-muted', state.muted);
      this.muteButton.setAttribute('aria-pressed', String(state.muted));

      const pauseSubText = isMultiplayer
        ? '联机对局进行中：注意暂停菜单不会冻结古宅中的对手与追猎者！'
        : isFreeMode
          ? '自由探索模式（无追猎者），随时可切回标准模式。'
          : '屏住呼吸，黑暗中的脚步尚未远去。';
      if (this.pauseSubEl.textContent !== pauseSubText) {
        this.pauseSubEl.textContent = pauseSubText;
      }

      const switchLabel = isMultiplayer
        ? '退出联机房间返回主界面'
        : isFreeMode
          ? '切为标准模式（开启追猎者）'
          : '切为自由模式（无追猎者）';
      if (this.modeSwitchPauseButton.textContent !== switchLabel) {
        this.modeSwitchPauseButton.textContent = switchLabel;
      }
      this.modeSwitchPauseButton.classList.toggle('is-free-target', !isFreeMode && !isMultiplayer);

      this.syncTouchToggleButton();
    }

    // Update Death / Defeat Screen stats
    if (state.phase === 'dead') {
      const deadEyebrow =
        isVersusMode && isStalkerRole ? '猎物逃出生天' : '狩猎终结';
      const deadTitle =
        isVersusMode && isStalkerRole
          ? '猎物逃脱了'
          : isVersusMode
            ? '你惨遭猎杀'
            : isCoopMode
              ? '全员倒下 · 逃生失败'
              : '你死在了空宅之中';
      const deadCause =
        isVersusMode && isStalkerRole
          ? '逃生者破解了全部三道门锁，推开大门逃出了空宅'
          : isVersusMode
            ? '真人追猎者的屠刀终结了你的逃亡'
            : isCoopMode
              ? '两名探索者都倒在了古宅的阴影之中'
              : '追猎者的利刃终结了你的逃亡';
      const restartDeathText = isMultiplayer ? '返回房间再战 / 互换阵营' : '重新挑战';

      if (this.deathEyebrowEl.textContent !== deadEyebrow) {
        this.deathEyebrowEl.textContent = deadEyebrow;
      }
      if (this.deathTitleEl.textContent !== deadTitle) this.deathTitleEl.textContent = deadTitle;
      if (this.deathCauseEl.textContent !== deadCause) this.deathCauseEl.textContent = deadCause;
      if (this.btnRestartDeath.textContent !== restartDeathText) {
        this.btnRestartDeath.textContent = restartDeathText;
      }
      this.btnTryFreeDeath.style.display = isMultiplayer ? 'none' : '';

      const timeStr = formatDuration(state.elapsedSeconds);
      const locksStr = `${locksCleared} / 3`;
      const spottedStr = `${state.timesSpotted} 次`;
      if (this.deathTimeVal.textContent !== timeStr) this.deathTimeVal.textContent = timeStr;
      if (this.deathLocksVal.textContent !== locksStr) this.deathLocksVal.textContent = locksStr;
      if (this.deathSpottedVal.textContent !== spottedStr) {
        this.deathSpottedVal.textContent = spottedStr;
      }
    }

    // Update Escape / Victory Screen stats (supports Tri-Endings: Main Exit A, B1 Sewer B, Backyard Gate C!)
    if (state.phase === 'escaped') {
      const isSewerEnding = state.escapeEnding === 'sewer_exit';
      const isCourtyardEnding = state.escapeEnding === 'courtyard_exit';
      const cyCleared = state.courtyardState
        ? Number(state.courtyardState.barBroken) +
          Number(state.courtyardState.winchRaised) +
          Number(state.courtyardState.gateUnlocked)
        : 0;
      const winEyebrow =
        isVersusMode && isStalkerRole
          ? '冷雾终局 · 猎杀完胜'
          : isCourtyardEnding
            ? '第三结局 · 后院大铁门突围'
            : isSewerEnding
              ? '第二结局 · 地下暗渠脱险'
              : '第一结局 · 正门破雾生还';
      const winTitle =
        isVersusMode && isStalkerRole
          ? '猎杀成功！'
          : isCourtyardEnding
            ? '冲破后院大铁门逃生！'
            : isSewerEnding
              ? '从地下暗渠成功逃生！'
              : isVersusMode
                ? '成功逃离猎杀！'
                : isCoopMode
                  ? '双人合作逃出生天！'
                  : isFreeMode
                    ? '自由探索通关！'
                    : '成功逃离空宅！';
      const winDesc =
        isVersusMode && isStalkerRole
          ? '逃生者终究没能逃出你的掌心，整栋古宅重归死寂。返回房间可互换阵营再战！'
          : isCourtyardEnding
            ? '你砸断腐朽横木、摇升铁门绞盘并用隐藏钥匙推开了北侧迷雾后院大铁门，迎着惨白月色逃离了空谷凶宅！'
            : isSewerEnding
              ? '你深入 B1 地下室切断高压蒸汽、打开地牢铁栅并破开排水铁网，顺着冰冷月色下的地下暗渠悄然逃离了空谷凶宅！'
              : isVersusMode
                ? '你在真人追猎者的步步紧逼下破解大门封锁，推开正门逃出生天！'
                : isCoopMode
                  ? '你们默契配合破解全部封锁与地下总栓，推开沉重的古宅大门，一起逃入了冰冷月色之中！'
                  : isFreeMode
                    ? '你已摸清扩建后的四层大宅、14 条暗道与三大逃生路线，准备好挑战持械追猎者了吗？'
                    : '你推开沉重的古宅大门，冰冷的夜风迎面拂来，阴影彻底被甩在身后。';
      const restartWinText = isVersusMode
        ? '返回房间再战 / 互换阵营'
        : isCoopMode
          ? '返回房间再来一局'
          : isFreeMode
            ? '再次自由探索'
            : '再次逃生';
      if (this.winEyebrowEl.textContent !== winEyebrow) this.winEyebrowEl.textContent = winEyebrow;
      if (this.winTitleEl.textContent !== winTitle) this.winTitleEl.textContent = winTitle;
      if (this.winDescEl.textContent !== winDesc) this.winDescEl.textContent = winDesc;
      if (this.btnRestartWin.textContent !== restartWinText) {
        this.btnRestartWin.textContent = restartWinText;
      }
      this.btnTryStandardWin.classList.toggle('is-visible', isFreeMode);

      const timeStr = formatDuration(state.elapsedSeconds);
      const spottedStr = isFreeMode ? '无追猎者' : `${state.timesSpotted} 次`;
      const locksStr = isCourtyardEnding
        ? `后院 ${cyCleared}/3`
        : isSewerEnding
          ? `暗渠 ${sewerStepsCleared}/3`
          : `${locksCleared} / ${totalMainLocks}`;
      if (this.winTimeVal.textContent !== timeStr) this.winTimeVal.textContent = timeStr;
      if (this.winSpottedVal.textContent !== spottedStr) {
        this.winSpottedVal.textContent = spottedStr;
      }
      if (this.winLocksVal.textContent !== locksStr) this.winLocksVal.textContent = locksStr;
    }

    // Sync Co-op Lobby Modal & In-Game Teammate / 3D Voice HUD
    this.syncCoopUI(state);
  }

  public showToast(message: string, tone: ToastTone = 'info'): void {
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }

    this.toastEl.textContent = this.touchMode ? adaptCopyForTouch(message) : message;
    this.toastEl.dataset.tone = tone;
    this.toastEl.classList.remove('is-visible');
    // Force reflow so rapid consecutive toasts re-trigger entrance transition
    void this.toastEl.offsetWidth;
    this.toastEl.classList.add('is-visible');

    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('is-visible');
      this.toastTimer = null;
    }, 3600);
  }

  public triggerJumpScare(): void {
    this.activateJumpScareVisual(true);
  }

  public dispose(): void {
    this.resetTouchInputs();
    this.abortController.abort();
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
    if (this.jumpScareTimer !== null) {
      window.clearTimeout(this.jumpScareTimer);
      this.jumpScareTimer = null;
    }
    for (const timerId of this.touchClickTimers) {
      window.clearTimeout(timerId);
    }
    this.touchClickTimers.clear();
    this.container.replaceChildren();
  }

  private activateJumpScareVisual(autoHide: boolean): void {
    if (this.jumpScareTimer !== null) {
      window.clearTimeout(this.jumpScareTimer);
      this.jumpScareTimer = null;
    }
    this.manualJumpScareActive = autoHide;
    this.jumpScareOverlay.classList.remove('is-active');
    void this.jumpScareOverlay.offsetWidth;
    this.jumpScareOverlay.classList.add('is-active');

    if (autoHide) {
      this.jumpScareTimer = window.setTimeout(() => {
        this.manualJumpScareActive = false;
        this.jumpScareTimer = null;
        if (this.currentPhase !== 'dying') {
          this.jumpScareOverlay.classList.remove('is-active');
        }
      }, 1150);
    }
  }

  private clearJumpScare(): void {
    if (this.jumpScareTimer !== null) {
      window.clearTimeout(this.jumpScareTimer);
      this.jumpScareTimer = null;
    }
    this.manualJumpScareActive = false;
    this.jumpScareOverlay.classList.remove('is-active');
  }

  private applyPhaseVisibility(phase: GamePhase): void {
    this.currentPhase = phase;
    this.menuScreen.classList.toggle('is-visible', phase === 'menu');
    if (phase !== 'menu') {
      this.setGuideModalOpen(false);
      this.setSettingsModalOpen(false);
      this.setCoopModalOpen(false);
    }
    this.hudLayer.classList.toggle('is-visible', phase === 'playing' || phase === 'paused');
    this.hudLayer.classList.toggle('is-dimmed', phase === 'paused');
    this.pauseScreen.classList.toggle('is-visible', phase === 'paused');
    this.deathScreen.classList.toggle('is-visible', phase === 'dead');
    this.winScreen.classList.toggle('is-visible', phase === 'escaped');

    if (phase !== 'dying' && !this.manualJumpScareActive) {
      this.jumpScareOverlay.classList.remove('is-active');
    }

    this.syncTouchLayerVisibility();
  }

  public setCoopModalOpen(open: boolean): void {
    this.coopModal.classList.toggle('is-open', open);
    this.coopModal.setAttribute('aria-hidden', String(!open));
  }

  private setGuideModalOpen(open: boolean): void {
    this.menuGuideModal.classList.toggle('is-open', open);
    this.menuGuideModal.setAttribute('aria-hidden', String(!open));
  }

  private setSettingsModalOpen(open: boolean): void {
    this.menuSettingsModal.classList.toggle('is-open', open);
    this.menuSettingsModal.setAttribute('aria-hidden', String(!open));
  }

  private syncSettingsControls(state: HUDStateSnapshot): void {
    const clampedSens = clamp(state.sensitivity, 0.4, 3.0);
    const sensFixed = clampedSens.toFixed(2);
    const settingsKey = `${sensFixed}|${state.touchAutoAccel ? 1 : 0}|${state.showFps ? 1 : 0}|${state.graphicsQuality}|${this.sliderDragging ? 1 : 0}`;
    if (this.lastSettingsKey === settingsKey) {
      return;
    }
    this.lastSettingsKey = settingsKey;

    const sensText = `${sensFixed}×`;

    if (!this.sliderDragging) {
      for (const slider of [this.sensitivitySlider, this.menuSensitivitySlider]) {
        const currentVal = Number.parseFloat(slider.value);
        if (Math.abs(currentVal - clampedSens) > 0.005) {
          slider.value = sensFixed;
        }
      }
    }
    if (this.sensitivityValue.textContent !== sensText) {
      this.sensitivityValue.textContent = sensText;
    }
    if (this.menuSensitivityValue.textContent !== sensText) {
      this.menuSensitivityValue.textContent = sensText;
    }

    for (const btn of [...this.pauseSensPresetButtons, ...this.menuSensPresetButtons]) {
      const target = Number.parseFloat(btn.dataset.sensPreset ?? '1');
      btn.classList.toggle('is-selected', Math.abs(target - clampedSens) < 0.08);
    }

    const accelLabel = state.touchAutoAccel ? '自适应加速：开' : '自适应加速：关';
    for (const btn of [this.pauseAutoAccelBtn, this.menuAutoAccelBtn]) {
      if (btn.textContent !== accelLabel) btn.textContent = accelLabel;
      btn.classList.toggle('is-active', state.touchAutoAccel);
      btn.setAttribute('aria-pressed', String(state.touchAutoAccel));
    }

    const fpsLabel = state.showFps ? '帧率显示：开' : '帧率显示：关';
    for (const btn of [this.pauseShowFpsBtn, this.menuShowFpsBtn]) {
      if (btn.textContent !== fpsLabel) btn.textContent = fpsLabel;
      btn.classList.toggle('is-active', state.showFps);
      btn.setAttribute('aria-pressed', String(state.showFps));
    }

    for (const btn of [...this.pauseQualityButtons, ...this.menuQualityButtons]) {
      const q = btn.dataset.quality as GraphicsQuality | undefined;
      const selected = q === state.graphicsQuality;
      btn.classList.toggle('is-selected', selected);
      btn.setAttribute('aria-pressed', String(selected));
    }
  }

  private syncCoopUI(state: HUDStateSnapshot): void {
    const coop = state.coop;
    const isCoopMatch =
      state.mode === 'coop' && (state.phase === 'playing' || state.phase === 'paused');
    const isVersusMatch =
      state.mode === 'versus' && (state.phase === 'playing' || state.phase === 'paused');
    const isMultiplayerPlaying = isCoopMatch || isVersusMatch;

    this.coopHudPanel.classList.toggle('is-visible', Boolean(isMultiplayerPlaying && coop));
    this.coopHudPanel.classList.toggle(
      'is-stalker-hud',
      Boolean(isVersusMatch && coop?.localVersusRole === 'stalker'),
    );
    this.downedBanner.classList.toggle(
      'is-visible',
      Boolean(isCoopMatch && coop && coop.localDowned),
    );

    const showHeadstart = Boolean(
      (isVersusMatch && coop && coop.versusHeadstartRemaining > 0.05) ||
        (state.phase === 'playing' && (state.breakerDelayRemaining ?? 0) > 0.05) ||
        (state.phase === 'playing' && (state.localStunnedRemaining ?? 0) > 0.05) ||
        (state.phase === 'playing' && (state.stalkerStunRemaining ?? 0) > 0.05),
    );
    this.headstartBanner.classList.toggle('is-visible', showHeadstart);
    if (showHeadstart) {
      let txt = '';
      if ((state.localStunnedRemaining ?? 0) > 0.05) {
        txt = `遭到武器命中眩晕：剩余 ${(state.localStunnedRemaining ?? 0).toFixed(1)} 秒`;
      } else if ((state.breakerDelayRemaining ?? 0) > 0.05) {
        txt = `3F 配电继电器充能：${(state.breakerDelayRemaining ?? 0).toFixed(1)} 秒 · 快钻东北滑道或躲入配电铁柜！`;
      } else if (isVersusMatch && coop && coop.versusHeadstartRemaining > 0.05) {
        const secs = Math.ceil(coop.versusHeadstartRemaining);
        txt =
          coop.localVersusRole === 'stalker'
            ? `猎杀准备倒计时：${secs} 秒 · 逃生者正在大厅出发`
            : `先手逃生倒计时：${secs} 秒 · 真人追猎者即将出动！`;
      } else if ((state.stalkerStunRemaining ?? 0) > 0.05) {
        txt = `追猎者已昏厥倒地：剩余 ${Math.ceil(state.stalkerStunRemaining ?? 0)} 秒`;
      }
      if (txt && this.headstartBannerText.textContent !== txt) {
        this.headstartBannerText.textContent = txt;
      }
    }

    if (!coop) return;

    const modalOpen = this.coopModal.classList.contains('is-open');
    if (!isMultiplayerPlaying && !modalOpen) return;

    // 1. Sync In-Game Co-op / Versus Panel & Downed Banner
    if (isMultiplayerPlaying) {
      if (isCoopMatch && coop.localDowned) {
        const secs = String(Math.max(0, Math.ceil(coop.localBleedout)));
        if (this.downedBannerTimer.textContent !== secs) {
          this.downedBannerTimer.textContent = secs;
        }
        const hint = this.touchMode ? '呼唤队友靠近点击交互救援' : '呼唤队友靠近按 [E] 救援';
        if (this.downedBannerHint.textContent !== hint) {
          this.downedBannerHint.textContent = hint;
        }
      }

      const speaking = coop.remoteVoiceLevel > 0.08;
      const wsDirect = coop.channel === 'ws' && coop.wsDirectState === 'direct';
      const roomBadge =
        coop.channel === 'p2p'
          ? `直连${coop.pingMs ? ` ${coop.pingMs}ms` : ''}`
          : coop.roomCode
            ? wsDirect
              ? `#${coop.roomCode} · 直连`
              : `#${coop.roomCode}`
            : '联机';
      if (this.coopHudRoomChip.textContent !== roomBadge) {
        this.coopHudRoomChip.textContent = roomBadge;
      }

      if (isVersusMatch) {
        const isStalker = coop.localVersusRole === 'stalker';
        const opponentTag = isStalker ? '逃生者' : '追猎者';
        const nameText = coop.teammateConnected
          ? `${opponentTag} · ${coop.teammateName}`
          : '对手已断开';
        if (this.coopHudTeammateName.textContent !== nameText) {
          this.coopHudTeammateName.textContent = nameText;
        }

        this.coopHudTeammateDot.classList.toggle('is-offline', !coop.teammateConnected);
        this.coopHudTeammateDot.classList.toggle(
          'is-downed',
          coop.survivorHp <= 1 || isStalker,
        );
        this.coopHudTeammateDot.classList.toggle(
          'is-speaking',
          coop.teammateConnected && speaking && !isStalker,
        );

        let statusLine: string;
        if (isStalker) {
          const hpLabel = `猎物生命 ${coop.survivorHp}/${coop.survivorMaxHp}`;
          const senseLine =
            coop.stalkerSenseActiveText ||
            (coop.stalkerLastNoiseText
              ? `声源：${coop.stalkerLastNoiseText}`
              : this.touchMode
                ? '倾听声响或点击直觉感知'
                : '倾听声响或按 [R] 感知');
          statusLine = `${hpLabel} · ${senseLine}`;
        } else {
          const hpLabel =
            coop.survivorHp >= coop.survivorMaxHp
              ? `状态健康 (${coop.survivorHp}/${coop.survivorMaxHp})`
              : `重伤警告 (${coop.survivorHp}/${coop.survivorMaxHp})`;
          statusLine = `${hpLabel} · 真人追猎者搜寻中`;
        }
        if (this.coopHudTeammateLoc.textContent !== statusLine) {
          this.coopHudTeammateLoc.textContent = statusLine;
        }
        this.coopHudTeammateLoc.classList.toggle('is-downed', coop.survivorHp <= 1);

        // Repurpose Q button in Versus: Stalker gets 直觉, Survivor hides Q ping
        if (isStalker) {
          if (!this.lastHudPingVisible) {
            this.lastHudPingVisible = true;
            this.btnHudPing.style.display = '';
          }
          const sensePrefix = this.touchMode ? '' : '[R] ';
          const senseText =
            coop.stalkerSenseCooldown > 0.1
              ? `${sensePrefix}${Math.ceil(coop.stalkerSenseCooldown)}s`
              : `${sensePrefix}直觉`;
          if (this.btnHudPing.textContent !== senseText) {
            this.btnHudPing.textContent = senseText;
          }
          this.btnHudPing.classList.toggle('is-live', coop.stalkerSenseCooldown <= 0.1);
        } else if (this.lastHudPingVisible) {
          this.lastHudPingVisible = false;
          this.btnHudPing.style.display = 'none';
        }
      } else {
        if (!this.lastHudPingVisible) {
          this.lastHudPingVisible = true;
          this.btnHudPing.style.display = '';
        }
        const pingLabel = this.touchMode ? '信号' : '[Q] 信号';
        if (this.btnHudPing.textContent !== pingLabel) {
          this.btnHudPing.textContent = pingLabel;
        }
        this.btnHudPing.classList.remove('is-live');

        const nameText = coop.teammateConnected ? coop.teammateName : '队友已断开';
        if (this.coopHudTeammateName.textContent !== nameText) {
          this.coopHudTeammateName.textContent = nameText;
        }

        this.coopHudTeammateDot.classList.toggle('is-offline', !coop.teammateConnected);
        this.coopHudTeammateDot.classList.toggle(
          'is-downed',
          coop.teammateConnected && coop.teammateDowned,
        );
        this.coopHudTeammateDot.classList.toggle(
          'is-speaking',
          coop.teammateConnected && !coop.teammateDowned && speaking,
        );

        let locText = '等待重连...';
        if (coop.teammateConnected) {
          const distM = Math.max(0, Math.round(coop.teammateDistance));
          const cleanRoom = stripFloorPrefix(coop.teammateRoom, coop.teammateFloor);
          const floorLbl = formatFloorLabel(coop.teammateFloor);
          locText = coop.teammateDowned
            ? `倒地呼救 ${Math.max(0, Math.ceil(coop.teammateBleedout))}s · ${floorLbl} ${cleanRoom}`
            : `${floorLbl} ${cleanRoom} · ${distM}m${speaking ? ' · 说话中' : ''}`;
        }
        if (this.coopHudTeammateLoc.textContent !== locText) {
          this.coopHudTeammateLoc.textContent = locText;
        }
        this.coopHudTeammateLoc.classList.toggle('is-downed', coop.teammateDowned);
      }

      // Mic button & live RMS meter
      const micLive = coop.micEnabled && !coop.micMuted;
      this.btnHudMic.classList.toggle('is-live', micLive);
      this.btnHudMic.classList.toggle('is-muted', coop.micEnabled && coop.micMuted);
      const micPrefix = this.touchMode ? '' : '[V] ';
      const micLabel = !coop.micEnabled
        ? `${micPrefix}开麦`
        : coop.micMuted
          ? `${micPrefix}已静音`
          : `${micPrefix}麦开`;
      const micIcon = micLive ? MENU_SVG_ICONS.micOn : MENU_SVG_ICONS.micOff;
      const micHtml = `${micIcon}<span>${micLabel}</span>`;
      if (this.btnHudMic.dataset.key !== micLabel) {
        this.btnHudMic.dataset.key = micLabel;
        this.btnHudMic.innerHTML = micHtml;
      }
      const micWidthStr = `${Math.round((clamp(coop.localVoiceLevel, 0, 1) * 100) / 2) * 2}%`;
      if (this.lastHudMicWidth !== micWidthStr) {
        this.lastHudMicWidth = micWidthStr;
        this.hudMicBar.style.width = micWidthStr;
      }

      const vmPrefix = this.touchMode ? '' : '[B] ';
      const vmText = coop.voiceMode === 'spatial' ? `${vmPrefix}3D空间` : `${vmPrefix}全图对讲`;
      if (this.btnHudVoiceMode.textContent !== vmText) {
        this.btnHudVoiceMode.textContent = vmText;
      }
      this.btnHudVoiceMode.classList.toggle('is-live', coop.voiceMode === 'spatial');
    }

    if (!modalOpen) return;

    // 2. Sync Co-op / Versus Room Modal (Channel A vs Channel B, Pre-Room vs In-Room Lobby)
    const inRoom = coop.status === 'in_room' && Boolean(coop.roomCode);
    this.coopPreView.classList.toggle('is-active', !inRoom);
    this.coopLobbyView.classList.toggle('is-active', inRoom);

    this.btnChannelWs.classList.toggle('is-selected', coop.channel === 'ws');
    this.btnChannelWs.setAttribute('aria-pressed', String(coop.channel === 'ws'));
    this.btnChannelP2P.classList.toggle('is-selected', coop.channel === 'p2p');
    this.btnChannelP2P.setAttribute('aria-pressed', String(coop.channel === 'p2p'));

    const fallbackMsg = coop.autoFallbackNotice ?? '';
    this.coopFallbackBanner.classList.toggle('is-visible', fallbackMsg.length > 0 && !inRoom);
    if (this.coopFallbackBanner.textContent !== fallbackMsg) {
      this.coopFallbackBanner.textContent = fallbackMsg;
    }

    this.coopChannelWsPane.classList.toggle('is-active', coop.channel === 'ws');
    this.coopChannelP2PPane.classList.toggle('is-active', coop.channel === 'p2p');

    // Channel B handshake step visibility
    if (coop.channel === 'p2p' && !inRoom) {
      const isHostConnecting = coop.p2pStep === 'host_connecting';
      const isHostWait = coop.p2pStep === 'host_waiting_answer' || isHostConnecting;
      const isGuestWait = coop.p2pStep === 'guest_waiting_connect';
      const isGathering = coop.p2pStep === 'gathering';
      this.coopP2PIdleBox.classList.toggle('is-active', !isHostWait && !isGuestWait);
      this.coopP2PHostBox.classList.toggle('is-active', isHostWait);
      this.coopP2PGuestBox.classList.toggle('is-active', isGuestWait);

      this.btnP2PCreate.disabled = isGathering;
      this.btnP2PJoin.disabled = isGathering;
      const p2pCreateText = isGathering ? '正在收集公网地址...' : '生成邀请口令';
      if (this.btnP2PCreate.textContent !== p2pCreateText) {
        this.btnP2PCreate.textContent = p2pCreateText;
      }
      const p2pJoinText = isGathering ? '正在收集公网地址...' : '生成应答口令';
      if (this.btnP2PJoin.textContent !== p2pJoinText) {
        this.btnP2PJoin.textContent = p2pJoinText;
      }

      this.btnP2PAcceptAnswer.disabled = isHostConnecting;
      const p2pAcceptText = isHostConnecting ? '正在建立直连...' : '确认连接';
      if (this.btnP2PAcceptAnswer.textContent !== p2pAcceptText) {
        this.btnP2PAcceptAnswer.textContent = p2pAcceptText;
      }

      if (coop.p2pSignalToken && coop.p2pSignalToken !== this.lastP2PSignalToken) {
        this.lastP2PSignalToken = coop.p2pSignalToken;
        if (isHostWait) {
          this.coopP2POfferOutput.value = coop.p2pSignalToken;
        } else if (isGuestWait) {
          this.coopP2PAnswerOutput.value = coop.p2pSignalToken;
        }
      }
    }

    const errMsg = coop.roomError || coop.voiceError || '';
    this.coopModalError.classList.toggle('is-visible', errMsg.length > 0);
    if (this.coopModalError.textContent !== errMsg) {
      this.coopModalError.textContent = errMsg;
    }

    const connecting = coop.status === 'connecting' && coop.channel === 'ws';
    this.btnCoopCreate.disabled = connecting;
    this.btnCoopJoin.disabled = connecting;
    this.btnCoopCreate.textContent = connecting ? '连接服务器中...' : '创建联机房间';
    this.btnCoopJoin.textContent = connecting ? '连接中...' : '加入房间';

    if (inRoom && coop.roomCode) {
      this.lastCoopRoomCode = coop.roomCode;
      const wsDirect = coop.channel === 'ws' && coop.wsDirectState === 'direct';
      const wsUpgrading = coop.channel === 'ws' && coop.wsDirectState === 'upgrading';
      const wsRelayOnly = coop.channel === 'ws' && coop.wsDirectState === 'relay_only';
      const channelTagText =
        coop.channel === 'p2p'
          ? '通道 B · 免代理直连'
          : wsDirect
            ? '通道 A · 已升级直连'
            : wsUpgrading
              ? '通道 A · 建立直连中'
              : '通道 A · 房间码直连';
      if (this.coopRoomChannelTag.textContent !== channelTagText) {
        this.coopRoomChannelTag.textContent = channelTagText;
      }
      this.coopRoomChannelTag.classList.toggle('is-p2p', coop.channel === 'p2p' || wsDirect);

      if (this.coopRoomCodeEl.textContent !== coop.roomCode) {
        this.coopRoomCodeEl.textContent = coop.roomCode;
      }
      const pingText =
        coop.channel === 'p2p'
          ? coop.pingMs !== null
            ? `点对点直连延迟 ${coop.pingMs} ms`
            : '点对点免代理直连已建立'
          : wsDirect
            ? coop.pingMs !== null
              ? `直连长通道已建立（不限时）· 延迟 ${coop.pingMs} ms`
              : '直连长通道已建立（不限时）'
            : wsUpgrading
              ? coop.pingMs !== null
                ? `房间已连通，自动建立直连中... (${coop.pingMs} ms)`
                : '房间已连通，自动建立直连中...'
              : wsRelayOnly
                ? coop.pingMs !== null
                  ? `服务器中转延迟 ${coop.pingMs} ms`
                  : '已连接房间服务器（中转模式）'
                : coop.pingMs !== null
                  ? `服务器延迟 ${coop.pingMs} ms`
                  : '已连接房间服务器';
      if (this.coopPingEl.textContent !== pingText) {
        this.coopPingEl.textContent = pingText;
      }
      this.btnCoopCopyLink.style.display = coop.channel === 'ws' ? '' : 'none';

      // Room Match Mode & Versus Seat Assignment
      const isHost = coop.role === 'host';
      const isVersusRoom = coop.matchMode === 'versus';
      this.btnLobbyModeCoop.classList.toggle('is-selected', !isVersusRoom);
      this.btnLobbyModeVersus.classList.toggle('is-selected', isVersusRoom);
      this.btnLobbyModeCoop.disabled = !isHost;
      this.btnLobbyModeVersus.disabled = !isHost;
      this.btnLobbySwapRoles.style.display = isVersusRoom && isHost ? '' : 'none';

      const membersKey = `${coop.matchMode}|${coop.stalkerSeat}|${coop.members
        .map((m) => `${m.peerId}:${m.name}:${m.role}`)
        .join('|')}`;
      if (membersKey !== this.lastCoopMembersKey) {
        this.lastCoopMembersKey = membersKey;
        const host = coop.members.find((m) => m.role === 'host');
        const guest = coop.members.find((m) => m.role === 'guest');

        const hostRoleLabel = isVersusRoom
          ? coop.stalkerSeat === 'host'
            ? '追猎者'
            : '逃生者'
          : '房主';
        const hostRoleClass = isVersusRoom
          ? coop.stalkerSeat === 'host'
            ? 'is-stalker'
            : 'is-guest'
          : '';

        const guestRoleLabel = isVersusRoom
          ? coop.stalkerSeat === 'guest'
            ? '追猎者'
            : '逃生者'
          : '已就绪';
        const guestRoleClass = isVersusRoom
          ? coop.stalkerSeat === 'guest'
            ? 'is-stalker'
            : 'is-guest'
          : 'is-guest';

        const hostHtml = host
          ? `<div class="hm-coop-member-slot"><span>${escapeHtml(host.name)}</span><span class="hm-coop-role-tag ${hostRoleClass}">${hostRoleLabel}</span></div>`
          : `<div class="hm-coop-member-slot is-empty"><span>等待房主...</span></div>`;
        const guestHtml = guest
          ? `<div class="hm-coop-member-slot"><span>${escapeHtml(guest.name)}</span><span class="hm-coop-role-tag ${guestRoleClass}">${guestRoleLabel}</span></div>`
          : `<div class="hm-coop-member-slot is-empty"><span>等待好友加入房间...</span></div>`;
        this.coopMembersList.innerHTML = hostHtml + guestHtml;
      }

      // Lobby mic test & live peer voice connectivity status
      const lobbyMicText = !coop.micEnabled
        ? '开启麦克风试音'
        : coop.micMuted
          ? '取消静音（已静音）'
          : '静音麦克风（已开启）';
      if (this.btnCoopLobbyMic.textContent !== lobbyMicText) {
        this.btnCoopLobbyMic.textContent = lobbyMicText;
      }
      this.btnCoopLobbyMic.classList.toggle('is-live', coop.micEnabled && !coop.micMuted);
      this.coopLobbyMicBar.style.width = `${Math.round(clamp(coop.localVoiceLevel, 0, 1) * 100)}%`;
      this.coopLobbyRemoteMicBar.style.width = `${Math.round(clamp(coop.remoteVoiceLevel, 0, 1) * 100)}%`;

      const hasTwo = coop.members.length >= 2;
      const voiceStatusText = !hasTwo
        ? '等待好友进房建立语音'
        : coop.voiceConnected
          ? coop.voiceRemoteAudioActive
            ? '语音通道已连通（可互相试麦）'
            : '语音通道已连通'
          : '正在建立语音通道...';
      if (this.coopLobbyVoiceStatus.textContent !== voiceStatusText) {
        this.coopLobbyVoiceStatus.textContent = voiceStatusText;
      }
      this.coopLobbyVoiceStatus.classList.toggle('is-connected', coop.voiceConnected);

      const lobbyVmText =
        coop.voiceMode === 'spatial' ? '语音：3D 近距空间' : '语音：全图对讲';
      if (this.btnCoopLobbyVoiceMode.textContent !== lobbyVmText) {
        this.btnCoopLobbyVoiceMode.textContent = lobbyVmText;
      }

      this.coopVoiceAttractsRoom.checked = coop.voiceAttractsStalker;
      this.coopVoiceAttractsRoom.disabled = !isHost;

      this.btnCoopStartMatch.style.display = isHost ? '' : 'none';
      this.btnCoopStartMatch.disabled = !hasTwo;
      this.btnCoopStartMatch.textContent = hasTwo
        ? isVersusRoom
          ? '开始 1v1 追逃对抗'
          : '开始双人合作逃生'
        : '等待好友加入 (1/2)';
      this.coopGuestWaitNote.classList.toggle('is-visible', !isHost);
    }
  }

  private readPlayerNickname(): string {
    const raw = this.coopNameInput.value.trim().slice(0, 12);
    const finalName = raw || '探索者';
    try {
      window.localStorage.setItem('hm_player_name', finalName);
    } catch {
      // Ignore storage errors
    }
    return finalName;
  }

  private syncTouchToggleButton(): void {
    const label = this.touchMode ? '触控按键: 开启' : '触控按键: 关闭';
    if (this.touchToggleButton.textContent !== label) {
      this.touchToggleButton.textContent = label;
    }
    this.touchToggleButton.classList.toggle('is-active', this.touchMode);
    this.touchToggleButton.setAttribute('aria-pressed', String(this.touchMode));

    const menuTouchText = this.touchMode ? '触控：开' : '触控：关';
    if (this.btnMenuTouchLabel.textContent !== menuTouchText) {
      this.btnMenuTouchLabel.textContent = menuTouchText;
    }
    this.btnMenuTouch.classList.toggle('is-active', this.touchMode);
    this.btnMenuTouch.setAttribute('aria-pressed', String(this.touchMode));
  }

  private syncTouchLayerVisibility(): void {
    const show = this.touchMode && this.currentPhase === 'playing';
    this.touchLayer.classList.toggle('is-visible', show);
    if (!show) {
      this.resetTouchInputs();
    }
  }

  private setTouchSprint(active: boolean): void {
    const changed = this.touchSprintActive !== active;
    this.touchSprintActive = active;
    this.btnTouchSprint.classList.toggle('is-active', active);
    this.btnTouchSprint.setAttribute('aria-pressed', String(active));
    if (changed) {
      this.callbacks.onTouchSprint?.(active);
    }
  }

  private resetJoystick(): void {
    const wasActive =
      this.joyPointerId !== null || this.touchJoystick.classList.contains('is-active');
    if (this.joyPointerId !== null) {
      try {
        if (this.touchJoystick.hasPointerCapture(this.joyPointerId)) {
          this.touchJoystick.releasePointerCapture(this.joyPointerId);
        }
      } catch {
        // Ignore capture release errors on synthetic or disconnected pointers
      }
    }
    this.joyPointerId = null;
    this.touchJoystick.classList.remove('is-active');
    this.touchJoystickKnob.style.transform = 'translate3d(0px, 0px, 0px)';
    if (wasActive) {
      this.callbacks.onTouchMove?.(0, 0);
    }
  }

  private resetLook(): void {
    if (this.lookPointerId !== null) {
      try {
        if (this.touchLookZone.hasPointerCapture(this.lookPointerId)) {
          this.touchLookZone.releasePointerCapture(this.lookPointerId);
        }
      } catch {
        // Ignore capture release errors on synthetic or disconnected pointers
      }
    }
    this.lookPointerId = null;
  }

  private resetTouchInputs(): void {
    this.resetJoystick();
    this.resetLook();
    this.setTouchSprint(false);
  }

  private updateJoystickFromClientPoint(clientX: number, clientY: number): void {
    const rect = this.cachedJoystickRect ?? this.touchJoystick.getBoundingClientRect();
    this.cachedJoystickRect = rect;
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const baseSize = Math.min(rect.width, rect.height);
    const maxRadius = baseSize > 0 ? Math.max(24, Math.min(46, baseSize * 0.36)) : 46;

    const mapped = mapTouchToStageAxes(clientX - cx, clientY - cy, this.forcedLandscape);
    let dx = mapped.x;
    let dy = mapped.y;
    const dist = Math.hypot(dx, dy);
    if (dist > maxRadius && dist > 1e-4) {
      const scale = maxRadius / dist;
      dx *= scale;
      dy *= scale;
    }

    this.touchJoystickKnob.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0px)`;

    let nx = dx / maxRadius;
    let ny = dy / maxRadius;
    const mag = Math.hypot(nx, ny);
    const deadzone = 0.12;

    if (mag < deadzone) {
      nx = 0;
      ny = 0;
    } else {
      const rescaled = clamp((mag - deadzone) / (1 - deadzone), 0, 1);
      nx = (nx / mag) * rescaled;
      ny = (ny / mag) * rescaled;
    }

    // Screen down (+dy) maps to backward (-y); screen up (-dy) maps to forward (+y)
    this.callbacks.onTouchMove?.(nx, -ny);
  }

  private bindTouchAction(element: HTMLElement, handler: () => void): void {
    const { signal } = this.abortController;
    let ignoreNextClick = false;
    let resetTimer: number | null = null;

    element.addEventListener(
      'pointerdown',
      (ev) => {
        ev.stopPropagation();
        ignoreNextClick = true;
        if (resetTimer !== null) {
          window.clearTimeout(resetTimer);
          this.touchClickTimers.delete(resetTimer);
        }
        resetTimer = window.setTimeout(() => {
          ignoreNextClick = false;
          if (resetTimer !== null) {
            this.touchClickTimers.delete(resetTimer);
            resetTimer = null;
          }
        }, 420);
        this.touchClickTimers.add(resetTimer);
        handler();
      },
      { signal },
    );

    element.addEventListener(
      'click',
      (ev) => {
        ev.stopPropagation();
        if (element instanceof HTMLButtonElement) {
          element.blur();
        }
        if (ignoreNextClick) {
          ignoreNextClick = false;
          if (resetTimer !== null) {
            window.clearTimeout(resetTimer);
            this.touchClickTimers.delete(resetTimer);
            resetTimer = null;
          }
          return;
        }
        handler();
      },
      { signal },
    );
  }

  private syncPreRoomMatchMode(): void {
    const isVersus = this.selectedRoomMatchMode === 'versus';
    this.btnPreModeCoop.classList.toggle('is-selected', !isVersus);
    this.btnPreModeCoop.setAttribute('aria-pressed', String(!isVersus));
    this.btnPreModeVersus.classList.toggle('is-selected', isVersus);
    this.btnPreModeVersus.setAttribute('aria-pressed', String(isVersus));
  }

  private syncMenuModeSelection(): void {
    const isStandard = this.selectedMenuMode === 'standard';
    const isCoop = this.selectedMenuMode === 'coop';
    const isVersus = this.selectedMenuMode === 'versus';
    const isFree = this.selectedMenuMode === 'free';

    this.btnModeStandard.classList.toggle('is-selected', isStandard);
    this.btnModeStandard.setAttribute('aria-pressed', String(isStandard));
    this.btnModeCoop.classList.toggle('is-selected', isCoop);
    this.btnModeCoop.setAttribute('aria-pressed', String(isCoop));
    this.btnModeVersus.classList.toggle('is-selected', isVersus);
    this.btnModeVersus.setAttribute('aria-pressed', String(isVersus));
    this.btnModeFree.classList.toggle('is-selected', isFree);
    this.btnModeFree.setAttribute('aria-pressed', String(isFree));

    if (isCoop) {
      this.selectedRoomMatchMode = 'coop';
      this.syncPreRoomMatchMode();
    } else if (isVersus) {
      this.selectedRoomMatchMode = 'versus';
      this.syncPreRoomMatchMode();
    }

    this.btnStartLabel.textContent = isVersus
      ? '1v1 对抗房间'
      : isCoop
        ? '双人联机房间'
        : '开始游戏';
    this.btnStart.classList.toggle('is-free-mode', isFree);
    this.btnStart.classList.toggle('is-coop-mode', isCoop);
    this.btnStart.classList.toggle('is-versus-mode', isVersus);

    this.menuTopModeChip.textContent = isVersus
      ? '1v1 非对称对抗'
      : isCoop
        ? '双人联机 · 3D语音'
        : isFree
          ? '自由探索模式'
          : '标准生存模式';
    this.menuTopModeChip.classList.toggle('is-free', isFree);
    this.menuTopModeChip.classList.toggle('is-coop', isCoop);
    this.menuTopModeChip.classList.toggle('is-versus', isVersus);

    this.menuModeHint.textContent = isVersus
      ? '1 人扮演追猎者 · 1 人扮演逃生者 · 支持 A/B 双通道免代理直连'
      : isCoop
        ? '双人合作分工解谜 · 倒地互救 · 支持免代理直连与 3D 空间语音'
        : isFree
          ? '无追猎者干扰 · 安心熟悉路线与三道门锁'
          : '持械追猎者跨层巡逻 · 可藏衣柜与床底';
    this.callbacks.onMenuModeChange?.(this.selectedMenuMode);
  }

  private copyTextWithToast(text: string, okToast: string): void {
    if (!text) return;
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard
        .writeText(text)
        .then(() => this.showToast(okToast, 'success'))
        .catch(() => this.showToast('请长按或全选文本框手动复制', 'info'));
    } else {
      this.showToast('请全选文本框手动复制', 'info');
    }
  }

  private bindEvents(): void {
    const { signal } = this.abortController;

    const btnResume = this.mustQuery<HTMLButtonElement>('#btn-resume');
    const btnRestartPause = this.mustQuery<HTMLButtonElement>('#btn-restart-pause');
    const btnMenuPause = this.mustQuery<HTMLButtonElement>('#btn-menu-pause');
    const btnMenuDeath = this.mustQuery<HTMLButtonElement>('#btn-menu-death');
    const btnMenuWin = this.mustQuery<HTMLButtonElement>('#btn-menu-win');

    this.btnModeStandard.addEventListener(
      'click',
      () => {
        this.btnModeStandard.blur();
        this.selectedMenuMode = 'standard';
        this.syncMenuModeSelection();
      },
      { signal },
    );

    this.btnModeCoop.addEventListener(
      'click',
      () => {
        this.btnModeCoop.blur();
        this.selectedMenuMode = 'coop';
        this.syncMenuModeSelection();
      },
      { signal },
    );

    this.btnModeVersus.addEventListener(
      'click',
      () => {
        this.btnModeVersus.blur();
        this.selectedMenuMode = 'versus';
        this.syncMenuModeSelection();
      },
      { signal },
    );

    this.btnModeFree.addEventListener(
      'click',
      () => {
        this.btnModeFree.blur();
        this.selectedMenuMode = 'free';
        this.syncMenuModeSelection();
      },
      { signal },
    );

    this.btnStart.addEventListener(
      'click',
      () => {
        this.btnStart.blur();
        this.setGuideModalOpen(false);
        if (this.selectedMenuMode === 'coop' || this.selectedMenuMode === 'versus') {
          this.setCoopModalOpen(true);
          return;
        }
        this.callbacks.onStartGame(this.selectedMenuMode);
      },
      { signal },
    );

    // Channel A / B switcher & pre-room match mode buttons
    this.btnChannelWs.addEventListener(
      'click',
      () => {
        this.btnChannelWs.blur();
        this.callbacks.onSelectTransportChannel?.('ws');
      },
      { signal },
    );

    this.btnChannelP2P.addEventListener(
      'click',
      () => {
        this.btnChannelP2P.blur();
        this.callbacks.onSelectTransportChannel?.('p2p');
      },
      { signal },
    );

    this.btnPreModeCoop.addEventListener(
      'click',
      () => {
        this.btnPreModeCoop.blur();
        this.selectedRoomMatchMode = 'coop';
        this.syncPreRoomMatchMode();
      },
      { signal },
    );

    this.btnPreModeVersus.addEventListener(
      'click',
      () => {
        this.btnPreModeVersus.blur();
        this.selectedRoomMatchMode = 'versus';
        this.syncPreRoomMatchMode();
      },
      { signal },
    );

    // Co-op / Versus Room Modal & Voice Controls
    this.btnCoopClose.addEventListener(
      'click',
      () => {
        this.btnCoopClose.blur();
        this.setCoopModalOpen(false);
      },
      { signal },
    );

    this.coopModal.addEventListener(
      'click',
      (ev) => {
        if (ev.target === this.coopModal) {
          this.setCoopModalOpen(false);
        }
      },
      { signal },
    );

    this.btnCoopCreate.addEventListener(
      'click',
      () => {
        this.btnCoopCreate.blur();
        const name = this.readPlayerNickname();
        this.callbacks.onCreateCoopRoom?.(
          name,
          this.coopVoiceAttractsCreate.checked,
          this.selectedRoomMatchMode,
        );
      },
      { signal },
    );

    this.btnCoopJoin.addEventListener(
      'click',
      () => {
        this.btnCoopJoin.blur();
        const code = this.coopCodeInput.value.trim();
        if (!code) {
          this.showToast('请输入 4 位房间码', 'warn');
          this.coopCodeInput.focus();
          return;
        }
        const name = this.readPlayerNickname();
        this.callbacks.onJoinCoopRoom?.(code, name);
      },
      { signal },
    );

    this.btnP2PCreate.addEventListener(
      'click',
      () => {
        this.btnP2PCreate.blur();
        const name = this.readPlayerNickname();
        this.callbacks.onSelectTransportChannel?.('p2p');
        this.callbacks.onCreateCoopRoom?.(
          name,
          this.coopVoiceAttractsCreate.checked,
          this.selectedRoomMatchMode,
        );
      },
      { signal },
    );

    this.btnP2PJoin.addEventListener(
      'click',
      () => {
        this.btnP2PJoin.blur();
        const offerToken = this.coopP2POfferInput.value.trim();
        if (!offerToken) {
          this.showToast('请先粘贴房主发来的邀请口令', 'warn');
          this.coopP2POfferInput.focus();
          return;
        }
        const name = this.readPlayerNickname();
        this.callbacks.onSelectTransportChannel?.('p2p');
        this.callbacks.onJoinCoopRoom?.(offerToken, name);
      },
      { signal },
    );

    this.btnP2PCopyOffer.addEventListener(
      'click',
      () => {
        this.btnP2PCopyOffer.blur();
        this.copyTextWithToast(
          this.coopP2POfferOutput.value,
          '已复制邀请口令！发送给好友即可免代理加入',
        );
      },
      { signal },
    );

    this.btnP2PCopyOfferLink.addEventListener(
      'click',
      () => {
        this.btnP2PCopyOfferLink.blur();
        const tok = this.coopP2POfferOutput.value.trim();
        if (!tok) return;
        const link = `${window.location.origin}${window.location.pathname}?channel=p2p&p2p=${encodeURIComponent(tok)}`;
        this.copyTextWithToast(link, '已复制免代理直连邀请链接！');
      },
      { signal },
    );

    this.btnP2PAcceptAnswer.addEventListener(
      'click',
      () => {
        this.btnP2PAcceptAnswer.blur();
        const answer = this.coopP2PAnswerInput.value.trim();
        if (!answer) {
          this.showToast('请先粘贴好友发回的应答口令', 'warn');
          this.coopP2PAnswerInput.focus();
          return;
        }
        this.callbacks.onAcceptP2PAnswer?.(answer);
      },
      { signal },
    );

    this.btnP2PCopyAnswer.addEventListener(
      'click',
      () => {
        this.btnP2PCopyAnswer.blur();
        this.copyTextWithToast(
          this.coopP2PAnswerOutput.value,
          '已复制应答口令！发回给房主即可完成直连',
        );
      },
      { signal },
    );

    const cancelP2P = (btn: HTMLButtonElement): void => {
      btn.blur();
      this.lastP2PSignalToken = '';
      this.coopP2PAnswerInput.value = '';
      this.callbacks.onLeaveCoopRoom?.();
      this.setCoopModalOpen(true);
    };
    this.btnP2PCancelHost.addEventListener('click', () => cancelP2P(this.btnP2PCancelHost), {
      signal,
    });
    this.btnP2PCancelGuest.addEventListener('click', () => cancelP2P(this.btnP2PCancelGuest), {
      signal,
    });

    this.btnLobbyModeCoop.addEventListener(
      'click',
      () => {
        this.btnLobbyModeCoop.blur();
        this.callbacks.onSetRoomMatchMode?.('coop');
      },
      { signal },
    );

    this.btnLobbyModeVersus.addEventListener(
      'click',
      () => {
        this.btnLobbyModeVersus.blur();
        this.callbacks.onSetRoomMatchMode?.('versus');
      },
      { signal },
    );

    this.btnLobbySwapRoles.addEventListener(
      'click',
      () => {
        this.btnLobbySwapRoles.blur();
        this.callbacks.onSwapVersusRoles?.();
      },
      { signal },
    );

    this.coopCodeInput.addEventListener(
      'keydown',
      (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          this.btnCoopJoin.click();
        }
      },
      { signal },
    );

    this.btnCoopCopyLink.addEventListener(
      'click',
      () => {
        this.btnCoopCopyLink.blur();
        if (!this.lastCoopRoomCode) return;
        const shareUrl = `${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(this.lastCoopRoomCode)}`;
        this.copyTextWithToast(shareUrl, `已复制邀请链接（房间 ${this.lastCoopRoomCode}）`);
      },
      { signal },
    );

    this.btnCoopLobbyMic.addEventListener(
      'click',
      () => {
        this.btnCoopLobbyMic.blur();
        this.callbacks.onToggleMic?.();
      },
      { signal },
    );

    this.btnCoopLobbyVoiceMode.addEventListener(
      'click',
      () => {
        this.btnCoopLobbyVoiceMode.blur();
        this.callbacks.onToggleVoiceMode?.();
      },
      { signal },
    );

    this.coopVoiceAttractsRoom.addEventListener(
      'change',
      () => {
        this.callbacks.onSetCoopVoiceAttracts?.(this.coopVoiceAttractsRoom.checked);
      },
      { signal },
    );

    this.btnCoopStartMatch.addEventListener(
      'click',
      () => {
        this.btnCoopStartMatch.blur();
        this.callbacks.onStartCoopMatch?.();
      },
      { signal },
    );

    this.btnCoopLeave.addEventListener(
      'click',
      () => {
        this.btnCoopLeave.blur();
        this.lastP2PSignalToken = '';
        this.callbacks.onLeaveCoopRoom?.();
      },
      { signal },
    );

    this.bindTouchAction(this.btnHudMic, () => {
      this.callbacks.onToggleMic?.();
    });

    this.bindTouchAction(this.btnHudVoiceMode, () => {
      this.callbacks.onToggleVoiceMode?.();
    });

    this.bindTouchAction(this.btnHudPing, () => {
      if (this.isLocalStalker) {
        this.callbacks.onStalkerSense?.();
      } else {
        this.callbacks.onSendQuickPing?.('gather');
      }
    });

    const openGuide = (btn: HTMLButtonElement): void => {
      btn.blur();
      this.setGuideModalOpen(true);
    };
    this.btnMenuGuideTop.addEventListener('click', () => openGuide(this.btnMenuGuideTop), {
      signal,
    });
    this.btnMenuGuide.addEventListener('click', () => openGuide(this.btnMenuGuide), {
      signal,
    });

    // Tap/click top-left status HUD to expand/collapse detailed 3-lock hints
    this.bindTouchAction(this.statusPanel, () => {
      if (this.currentPhase === 'playing') {
        this.statusPanel.classList.toggle('is-expanded');
      }
    });

    this.btnMenuSettingsTop.addEventListener(
      'click',
      () => {
        this.btnMenuSettingsTop.blur();
        this.setSettingsModalOpen(true);
      },
      { signal },
    );

    this.btnSettingsClose.addEventListener(
      'click',
      () => {
        this.btnSettingsClose.blur();
        this.setSettingsModalOpen(false);
      },
      { signal },
    );

    this.menuSettingsModal.addEventListener(
      'click',
      (ev) => {
        if (ev.target === this.menuSettingsModal) {
          this.setSettingsModalOpen(false);
        }
      },
      { signal },
    );

    this.btnGuideClose.addEventListener(
      'click',
      () => {
        this.btnGuideClose.blur();
        this.setGuideModalOpen(false);
      },
      { signal },
    );

    this.menuGuideModal.addEventListener(
      'click',
      (ev) => {
        if (ev.target === this.menuGuideModal) {
          this.setGuideModalOpen(false);
        }
      },
      { signal },
    );

    window.addEventListener(
      'keydown',
      (ev) => {
        if (ev.code === 'Escape') {
          if (this.menuGuideModal.classList.contains('is-open')) {
            this.setGuideModalOpen(false);
          } else if (this.menuSettingsModal.classList.contains('is-open')) {
            this.setSettingsModalOpen(false);
          } else if (this.coopModal.classList.contains('is-open')) {
            this.setCoopModalOpen(false);
          }
        }
      },
      { signal },
    );

    this.btnMenuMute.addEventListener(
      'click',
      () => {
        this.btnMenuMute.blur();
        this.callbacks.onToggleMute();
      },
      { signal },
    );

    this.btnMenuTouch.addEventListener(
      'click',
      () => {
        this.btnMenuTouch.blur();
        this.setTouchMode(!this.touchMode);
      },
      { signal },
    );

    this.modeSwitchPauseButton.addEventListener(
      'click',
      () => {
        this.modeSwitchPauseButton.blur();
        if (this.currentMode === 'coop' || this.currentMode === 'versus') {
          this.callbacks.onLeaveCoopRoom?.();
          return;
        }
        const nextMode: GameMode = this.currentMode === 'free' ? 'standard' : 'free';
        this.selectedMenuMode = nextMode;
        this.syncMenuModeSelection();
        this.callbacks.onSwitchMode?.(nextMode);
      },
      { signal },
    );

    this.btnTryFreeDeath.addEventListener(
      'click',
      () => {
        this.btnTryFreeDeath.blur();
        this.selectedMenuMode = 'free';
        this.syncMenuModeSelection();
        this.callbacks.onSwitchMode?.('free');
      },
      { signal },
    );

    this.btnTryStandardWin.addEventListener(
      'click',
      () => {
        this.btnTryStandardWin.blur();
        this.selectedMenuMode = 'standard';
        this.syncMenuModeSelection();
        this.callbacks.onSwitchMode?.('standard');
      },
      { signal },
    );

    btnResume.addEventListener(
      'click',
      () => {
        btnResume.blur();
        this.callbacks.onResumeGame();
      },
      { signal },
    );

    const bindRestart = (btn: HTMLButtonElement): void => {
      btn.addEventListener(
        'click',
        () => {
          btn.blur();
          this.callbacks.onRestartGame();
        },
        { signal },
      );
    };
    bindRestart(btnRestartPause);
    bindRestart(this.btnRestartDeath);
    bindRestart(this.btnRestartWin);

    const bindReturnMenu = (btn: HTMLButtonElement): void => {
      btn.addEventListener(
        'click',
        () => {
          btn.blur();
          this.callbacks.onReturnToMenu?.();
        },
        { signal },
      );
    };
    bindReturnMenu(btnMenuPause);
    bindReturnMenu(btnMenuDeath);
    bindReturnMenu(btnMenuWin);

    this.muteButton.addEventListener(
      'click',
      () => {
        this.muteButton.blur();
        this.callbacks.onToggleMute();
      },
      { signal },
    );

    this.touchToggleButton.addEventListener(
      'click',
      () => {
        this.touchToggleButton.blur();
        this.setTouchMode(!this.touchMode);
      },
      { signal },
    );

    const bindSensitivitySlider = (slider: HTMLInputElement): void => {
      slider.addEventListener(
        'pointerdown',
        () => {
          this.sliderDragging = true;
        },
        { signal },
      );
      slider.addEventListener(
        'input',
        () => {
          const raw = Number.parseFloat(slider.value);
          const value = clamp(Number.isFinite(raw) ? raw : 1.0, 0.4, 3.0);
          this.currentSensitivity = value;
          this.sensitivityValue.textContent = `${value.toFixed(2)}×`;
          this.menuSensitivityValue.textContent = `${value.toFixed(2)}×`;
          this.callbacks.onSensitivityChange(value);
        },
        { signal },
      );
    };
    bindSensitivitySlider(this.sensitivitySlider);
    bindSensitivitySlider(this.menuSensitivitySlider);

    window.addEventListener(
      'pointerup',
      () => {
        this.sliderDragging = false;
      },
      { signal },
    );

    for (const btn of [...this.pauseSensPresetButtons, ...this.menuSensPresetButtons]) {
      btn.addEventListener(
        'click',
        () => {
          btn.blur();
          const val = clamp(Number.parseFloat(btn.dataset.sensPreset ?? '1.2'), 0.4, 3.0);
          this.currentSensitivity = val;
          this.callbacks.onSensitivityChange(val);
        },
        { signal },
      );
    }

    for (const btn of [this.pauseAutoAccelBtn, this.menuAutoAccelBtn]) {
      btn.addEventListener(
        'click',
        () => {
          btn.blur();
          this.currentTouchAutoAccel = !this.currentTouchAutoAccel;
          this.callbacks.onTouchAutoAccelChange?.(this.currentTouchAutoAccel);
        },
        { signal },
      );
    }

    for (const btn of [this.pauseShowFpsBtn, this.menuShowFpsBtn]) {
      btn.addEventListener(
        'click',
        () => {
          btn.blur();
          this.currentShowFps = !this.currentShowFps;
          this.callbacks.onToggleShowFps?.();
        },
        { signal },
      );
    }

    for (const btn of [...this.pauseQualityButtons, ...this.menuQualityButtons]) {
      btn.addEventListener(
        'click',
        () => {
          btn.blur();
          const q = btn.dataset.quality as GraphicsQuality | undefined;
          if (q === 'low' || q === 'medium' || q === 'high') {
            this.callbacks.onGraphicsQualityChange?.(q);
          }
        },
        { signal },
      );
    }

    for (let i = 0; i < 4; i++) {
      const slotIndex = i as 0 | 1 | 2 | 3;
      const btn = this.slots[slotIndex].button;
      this.bindTouchAction(btn, () => {
        this.callbacks.onSelectSlot(slotIndex);
      });
    }

    // Center interact prompt tap support in touch mode
    this.bindTouchAction(this.interactPrompt, () => {
      if (
        this.touchMode &&
        this.currentPhase === 'playing' &&
        this.interactPrompt.classList.contains('is-visible')
      ) {
        this.callbacks.onTouchInteract?.();
      }
    });

    // Touch action cluster & pause button
    this.bindTouchAction(this.btnTouchPause, () => {
      if (this.currentPhase === 'playing') {
        this.resetTouchInputs();
        this.callbacks.onPauseGame?.();
      }
    });

    this.bindTouchAction(this.btnTouchInteract, () => {
      if (this.currentPhase === 'playing') {
        if (this.isLocalStalker && !this.lastHasInteractTarget) {
          this.callbacks.onStalkerAttack?.();
        } else if (!this.isLocalStalker && !this.lastHasInteractTarget && this.lastSelectedWeapon) {
          this.callbacks.onFireWeapon?.();
        } else {
          this.callbacks.onTouchInteract?.();
        }
      }
    });

    this.bindTouchAction(this.btnTouchSprint, () => {
      if (this.currentPhase !== 'playing') return;
      if (this.lastIsHiding || this.lastIsCrouching) {
        this.setTouchSprint(false);
        return;
      }
      this.setTouchSprint(!this.touchSprintActive);
    });

    this.bindTouchAction(this.btnTouchCrouch, () => {
      if (this.currentPhase === 'playing' && !this.isLocalStalker) {
        this.callbacks.onTouchCrouch?.();
      }
    });

    this.bindTouchAction(this.btnTouchFlashlight, () => {
      if (this.currentPhase === 'playing') {
        if (this.isLocalStalker) {
          this.callbacks.onStalkerAttack?.();
        } else {
          this.callbacks.onTouchFlashlight?.();
        }
      }
    });

    this.bindTouchAction(this.btnTouchDrop, () => {
      if (this.currentPhase === 'playing') {
        if (this.isLocalStalker) {
          this.callbacks.onStalkerSense?.();
        } else {
          this.callbacks.onTouchDrop?.();
        }
      }
    });

    // Independent Left-Bottom Virtual Joystick multi-touch pointer handling
    this.touchJoystick.addEventListener(
      'pointerdown',
      (ev) => {
        ev.stopPropagation();
        ev.preventDefault();
        if (this.currentPhase !== 'playing' || !this.touchMode || this.lastIsWardrobeHiding) {
          return;
        }
        if (this.joyPointerId !== null) return;

        this.joyPointerId = ev.pointerId;
        this.cachedJoystickRect = this.touchJoystick.getBoundingClientRect();
        this.touchJoystick.classList.add('is-active');
        try {
          this.touchJoystick.setPointerCapture(ev.pointerId);
        } catch {
          // Ignore pointer capture rejection
        }
        this.updateJoystickFromClientPoint(ev.clientX, ev.clientY);
      },
      { signal },
    );

    this.touchJoystick.addEventListener(
      'pointermove',
      (ev) => {
        if (ev.pointerId !== this.joyPointerId) return;
        ev.stopPropagation();
        if (this.currentPhase !== 'playing' || !this.touchMode || this.lastIsWardrobeHiding) {
          this.resetJoystick();
          return;
        }
        this.updateJoystickFromClientPoint(ev.clientX, ev.clientY);
      },
      { signal },
    );

    const onJoystickRelease = (ev: PointerEvent): void => {
      if (ev.pointerId !== this.joyPointerId) return;
      ev.stopPropagation();
      this.resetJoystick();
    };
    this.touchJoystick.addEventListener('pointerup', onJoystickRelease, { signal });
    this.touchJoystick.addEventListener('pointercancel', onJoystickRelease, { signal });
    this.touchJoystick.addEventListener('lostpointercapture', onJoystickRelease, { signal });

    // Independent Right-Side Touch Look surface multi-touch pointer handling
    this.touchLookZone.addEventListener(
      'pointerdown',
      (ev) => {
        if (this.currentPhase !== 'playing' || !this.touchMode) return;
        if (this.lookPointerId !== null) return;
        ev.preventDefault();

        this.lookPointerId = ev.pointerId;
        this.lookLastX = ev.clientX;
        this.lookLastY = ev.clientY;
        try {
          this.touchLookZone.setPointerCapture(ev.pointerId);
        } catch {
          // Ignore pointer capture rejection
        }
      },
      { signal },
    );

    this.touchLookZone.addEventListener(
      'pointermove',
      (ev) => {
        if (ev.pointerId !== this.lookPointerId) return;
        if (this.currentPhase !== 'playing' || !this.touchMode) {
          this.resetLook();
          return;
        }

        const rawDx = ev.clientX - this.lookLastX;
        const rawDy = ev.clientY - this.lookLastY;
        this.lookLastX = ev.clientX;
        this.lookLastY = ev.clientY;
        const mapped = mapTouchToStageAxes(rawDx, rawDy, this.forcedLandscape);
        const dx = clamp(mapped.x, -80, 80);
        const dy = clamp(mapped.y, -80, 80);

        if (dx !== 0 || dy !== 0) {
          const { deltaYaw, deltaPitch } = computeTouchLookDelta(
            dx,
            dy,
            this.stageWidth,
            this.currentSensitivity,
            this.currentTouchAutoAccel,
          );
          this.callbacks.onTouchLook?.(deltaYaw, deltaPitch);
        }
      },
      { signal },
    );

    const onLookRelease = (ev: PointerEvent): void => {
      if (ev.pointerId !== this.lookPointerId) return;
      this.resetLook();
    };
    this.touchLookZone.addEventListener('pointerup', onLookRelease, { signal });
    this.touchLookZone.addEventListener('pointercancel', onLookRelease, { signal });
    this.touchLookZone.addEventListener('lostpointercapture', onLookRelease, { signal });

    // Clear stuck touch inputs if window loses focus or tab goes background
    window.addEventListener(
      'blur',
      () => {
        this.resetTouchInputs();
      },
      { signal },
    );

    document.addEventListener(
      'visibilitychange',
      () => {
        if (document.hidden) {
          this.resetTouchInputs();
        }
      },
      { signal },
    );
  }

  private mustQuery<T extends Element>(selector: string): T {
    const el = this.root.querySelector<T>(selector);
    if (!el) {
      throw new Error(`Missing HUD element: ${selector}`);
    }
    return el;
  }
}
