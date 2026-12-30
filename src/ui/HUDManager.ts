import { ITEM_METADATA } from '../core/constants.ts';
import { clamp } from '../core/math.ts';
import type {
  GameMode,
  GamePhase,
  HUDStateSnapshot,
  InteractTarget,
  ItemId,
  UICallbacks,
} from '../core/types.ts';

export type ToastTone = 'info' | 'warn' | 'danger' | 'success';

interface SlotRefs {
  button: HTMLButtonElement;
  icon: HTMLSpanElement;
  name: HTMLSpanElement;
  renderedItem: ItemId | null | undefined;
}

const ITEM_SVG_ICONS: Record<ItemId, string> = {
  fuse: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="4" y="11" width="6" height="10" rx="1.5" fill="currentColor" opacity="0.9"/>
    <rect x="22" y="11" width="6" height="10" rx="1.5" fill="currentColor" opacity="0.9"/>
    <rect x="10" y="12.5" width="12" height="7" stroke="currentColor" stroke-width="1.6" fill="currentColor" fill-opacity="0.14"/>
    <path d="M10 16 L13.5 16 L15 13.8 L17 18.2 L18.5 16 L22 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  bolt_cutters: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M9 26 L15 14 L12 8 C11 6.5 13.5 5.5 15 7.5 L16 10 L17 7.5 C18.5 5.5 21 6.5 20 8 L17 14 L23 26" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16" cy="14" r="2.2" fill="currentColor"/>
    <path d="M8 22 L11 26 M24 22 L21 26" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
  </svg>`,
  crowbar: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M8 25 L21 11 C23 9 25.5 9.5 26 12 C26.3 13.5 25.2 14.5 24 14.2" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M6.5 26.5 L10 23.2 M6 24.2 L8.2 26.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,
  exit_key: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <circle cx="11" cy="16" r="5" stroke="currentColor" stroke-width="2.1"/>
    <circle cx="11" cy="16" r="1.6" fill="currentColor"/>
    <path d="M16 16 L27 16 M22 16 L22 20.5 M25.5 16 L25.5 19.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
  </svg>`,
};

const TOUCH_BTN_ICONS = {
  interact: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3.5V11M8.5 6.5V12M15.5 6.5V12.5M6 10.5V14.5C6 18 8.4 20.5 12 20.5C15.6 20.5 18 18 18 14.5V10.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  sprint: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6.5 6L12.5 12L6.5 18M12.5 6L18.5 12L12.5 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  crouch: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="13" cy="6.5" r="2.2" stroke="currentColor" stroke-width="1.8"/>
    <path d="M7 18.5H17M9.5 18.5L11 13.5L14.5 15L15.5 18.5M10 13L13 10.5L16.5 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  flashlight: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 16.5L12.5 10L15 12.5L8.5 19L6 16.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M12.5 10L15.5 7L18 9.5L15 12.5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M17.5 4.5L19 3M20 7.5H22M19.5 11.5L21 13" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </svg>`,
  drop: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 4.5V15.5M8 12L12 16L16 12M6 19.5H18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
};

const MENU_SVG_ICONS = {
  crest: `<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <path d="M28 4C18 4 11 11.8 11 21.5C11 28.4 14.3 33.4 18.8 36.2L17.6 43.2H38.4L37.2 36.2C41.7 33.4 45 28.4 45 21.5C45 11.8 38 4 28 4Z" stroke="currentColor" stroke-width="2" fill="rgba(16,8,10,0.72)"/>
    <ellipse cx="21.5" cy="22.5" rx="3.8" ry="4.4" fill="#c92a35"/>
    <ellipse cx="34.5" cy="22.5" rx="3.8" ry="4.4" fill="#c92a35"/>
    <path d="M28 27L25.6 32H30.4L28 27Z" fill="currentColor" opacity="0.88"/>
    <path d="M21 39V43M25.5 39V43M30.5 39V43M35 39V43" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M28 45.5C28 45.5 25.2 49.4 25.2 51.3C25.2 52.8 26.5 54 28 54C29.5 54 30.8 52.8 30.8 51.3C30.8 49.4 28 45.5 28 45.5Z" fill="#c92a35"/>
  </svg>`,
  standard: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M14.8 3.2L16.8 5.2L8.6 13.4L6.2 11L14.8 3.2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M6.2 11L3.5 16.5L9 13.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12.2 5.8L14.2 7.8" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,
  free: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M10 3.2C8.4 5.2 7.5 6.8 7.5 8.4C7.5 9.8 8.6 10.9 10 10.9C11.4 10.9 12.5 9.8 12.5 8.4C12.5 6.8 11.6 5.2 10 3.2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <rect x="6.2" y="11" width="7.6" height="5.2" rx="1.4" stroke="currentColor" stroke-width="1.5"/>
    <path d="M5 16.5H15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,
  guide: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3.5 4.5C3.5 3.9 4 3.5 4.6 3.5H8.5C9.4 3.5 10 4.1 10 5V16C10 15.2 9.3 14.6 8.4 14.6H4.6C4 14.6 3.5 14.2 3.5 13.6V4.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M16.5 4.5C16.5 3.9 16 3.5 15.4 3.5H11.5C10.6 3.5 10 4.1 10 5V16C10 15.2 10.7 14.6 11.6 14.6H15.4C16 14.6 16.5 14.2 16.5 13.6V4.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`,
  playKey: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="7" cy="10" r="3.4" stroke="currentColor" stroke-width="1.8"/>
    <path d="M10.4 10H17.2M14.4 10V13M16.6 10V12.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,
  touch: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="5.2" y="2.5" width="9.6" height="15" rx="2" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="10" cy="14.6" r="1" fill="currentColor"/>
    <path d="M8 5.2H12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`,
  soundOn: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3.8 8H6.8L10.8 4.6V15.4L6.8 12H3.8V8Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M13.5 7.2C14.7 8.4 14.7 11.6 13.5 12.8M15.6 5.2C17.8 7.5 17.8 12.5 15.6 14.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,
  soundOff: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3.8 8H6.8L10.8 4.6V15.4L6.8 12H3.8V8Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M13.5 7.5L17.2 12.5M17.2 7.5L13.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
  coop: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="7.2" cy="7.2" r="2.7" stroke="currentColor" stroke-width="1.5"/>
    <path d="M2.8 15.8C3.2 12.9 5 11.4 7.2 11.4C9.4 11.4 11.2 12.9 11.6 15.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="13.5" cy="7.8" r="2.2" stroke="currentColor" stroke-width="1.5"/>
    <path d="M11.8 11.8C12.3 11.6 12.9 11.5 13.5 11.5C15.4 11.5 16.9 12.8 17.3 15.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,
  micOn: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="7.2" y="2.8" width="5.6" height="9.2" rx="2.8" stroke="currentColor" stroke-width="1.6"/>
    <path d="M4.8 9.8C4.8 12.8 7.1 15 10 15C12.9 15 15.2 12.8 15.2 9.8M10 15V17.6M7.4 17.6H12.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,
  micOff: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="7.2" y="2.8" width="5.6" height="9.2" rx="2.8" stroke="currentColor" stroke-width="1.6"/>
    <path d="M4.8 9.8C4.8 12.8 7.1 15 10 15C12.9 15 15.2 12.8 15.2 9.8M10 15V17.6M3.5 3.5L16.5 16.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
};

function detectInitialTouchMode(): boolean {
  if (typeof window === 'undefined') return false;
  const coarse =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;
  const maxPoints =
    typeof navigator !== 'undefined' && typeof navigator.maxTouchPoints === 'number'
      ? navigator.maxTouchPoints
      : 0;
  return coarse || maxPoints > 0;
}

function getTouchInteractLabel(target: InteractTarget | null): string {
  if (!target) return '交互';
  switch (target.kind) {
    case 'item':
      return '拾取';
    case 'door':
      return target.label.includes('关') ? '关门' : '开门';
    case 'drawer':
      return '抽屉';
    case 'wardrobe':
      return target.label.includes('走出') ? '走出' : '躲藏';
    case 'bed':
      return target.label.includes('爬出') ? '爬出' : '躲藏';
    case 'crate':
      return '撬箱';
    case 'breaker':
      return '配电';
    case 'revive':
      return '救援';
    case 'exit':
      if (target.label.includes('逃生') || target.label.includes('推开')) {
        return '逃生';
      }
      return '解锁';
  }
}

function formatDuration(seconds: number): string {
  const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function itemColorHex(itemId: ItemId): string {
  return `#${ITEM_METADATA[itemId].color.toString(16).padStart(6, '0')}`;
}

function stripFloorPrefix(roomName: string, floor: number): string {
  const prefix = `${floor}F `;
  if (roomName.startsWith(prefix)) {
    return roomName.slice(prefix.length).trim();
  }
  return roomName;
}

export class HUDManager {
  private readonly container: HTMLElement;
  private readonly callbacks: UICallbacks;
  private readonly abortController = new AbortController();

  // Root wrapper
  private readonly root: HTMLDivElement;

  // Atmospheric overlays
  private readonly dangerVignette: HTMLDivElement;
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
  private readonly floorBadge: HTMLSpanElement;
  private readonly modeBadge: HTMLSpanElement;
  private readonly roomLabel: HTMLSpanElement;
  private readonly locksCount: HTMLSpanElement;
  private readonly lockShutterRow: HTMLLIElement;
  private readonly lockShutterNote: HTMLSpanElement;
  private readonly lockChainRow: HTMLLIElement;
  private readonly lockChainNote: HTMLSpanElement;
  private readonly lockMainRow: HTMLLIElement;
  private readonly lockMainNote: HTMLSpanElement;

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

  // Bottom-center inventory
  private readonly selectedHintWrap: HTMLDivElement;
  private readonly selectedDesc: HTMLSpanElement;
  private readonly dropHint: HTMLSpanElement;
  private readonly slots: [SlotRefs, SlotRefs, SlotRefs];

  // Menu & Mode controls
  private readonly btnModeStandard: HTMLButtonElement;
  private readonly btnModeCoop: HTMLButtonElement;
  private readonly btnModeFree: HTMLButtonElement;
  private readonly btnStart: HTMLButtonElement;
  private readonly btnStartLabel: HTMLSpanElement;
  private readonly menuModeHint: HTMLSpanElement;
  private readonly menuTopModeChip: HTMLSpanElement;
  private readonly btnMenuGuideTop: HTMLButtonElement;
  private readonly btnMenuGuide: HTMLButtonElement;
  private readonly btnMenuMute: HTMLButtonElement;
  private readonly btnMenuTouch: HTMLButtonElement;
  private readonly btnMenuTouchLabel: HTMLSpanElement;
  private readonly menuGuideModal: HTMLDivElement;
  private readonly btnGuideClose: HTMLButtonElement;
  private lastMenuMuted: boolean | null = null;

  // Co-op Room Modal & In-Game Voice/Teammate HUD
  private readonly coopModal: HTMLDivElement;
  private readonly btnCoopClose: HTMLButtonElement;
  private readonly coopPreView: HTMLDivElement;
  private readonly coopLobbyView: HTMLDivElement;
  private readonly coopNameInput: HTMLInputElement;
  private readonly coopCodeInput: HTMLInputElement;
  private readonly coopVoiceAttractsCreate: HTMLInputElement;
  private readonly btnCoopCreate: HTMLButtonElement;
  private readonly btnCoopJoin: HTMLButtonElement;
  private readonly coopModalError: HTMLDivElement;
  private readonly coopRoomCodeEl: HTMLElement;
  private readonly coopPingEl: HTMLElement;
  private readonly btnCoopCopyLink: HTMLButtonElement;
  private readonly coopMembersList: HTMLDivElement;
  private readonly btnCoopLobbyMic: HTMLButtonElement;
  private readonly coopLobbyMicBar: HTMLDivElement;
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
  private readonly downedBannerTimer: HTMLElement;

  // Pause controls
  private readonly pauseSubEl: HTMLElement;
  private readonly sensitivitySlider: HTMLInputElement;
  private readonly sensitivityValue: HTMLSpanElement;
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
  private readonly btnTouchDrop: HTMLButtonElement;

  // Death & Win stat values
  private readonly deathTitleEl: HTMLElement;
  private readonly deathCauseEl: HTMLElement;
  private readonly deathTimeVal: HTMLElement;
  private readonly deathLocksVal: HTMLElement;
  private readonly deathSpottedVal: HTMLElement;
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
  private currentMode: GameMode = 'standard';
  private toastTimer: number | null = null;
  private jumpScareTimer: number | null = null;
  private manualJumpScareActive = false;
  private sliderDragging = false;
  private touchMode = false;
  private currentSensitivity = 1.0;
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
    this.root.innerHTML = this.buildMarkup();
    this.container.replaceChildren(this.root);

    // Query cached DOM refs
    this.dangerVignette = this.mustQuery<HTMLDivElement>('.hm-danger-vignette');
    this.wardrobeOverlay = this.mustQuery<HTMLDivElement>('.hm-wardrobe-overlay');
    this.underHideOverlay = this.mustQuery<HTMLDivElement>('.hm-underhide-overlay');
    this.jumpScareOverlay = this.mustQuery<HTMLDivElement>('.hm-jumpscare-overlay');

    this.menuScreen = this.mustQuery<HTMLElement>('.hm-screen-menu');
    this.hudLayer = this.mustQuery<HTMLElement>('.hm-hud');
    this.pauseScreen = this.mustQuery<HTMLElement>('.hm-screen-pause');
    this.deathScreen = this.mustQuery<HTMLElement>('.hm-screen-dead');
    this.winScreen = this.mustQuery<HTMLElement>('.hm-screen-escaped');

    this.floorBadge = this.mustQuery<HTMLSpanElement>('[data-hm="floor-badge"]');
    this.modeBadge = this.mustQuery<HTMLSpanElement>('[data-hm="mode-badge"]');
    this.roomLabel = this.mustQuery<HTMLSpanElement>('[data-hm="room-label"]');
    this.locksCount = this.mustQuery<HTMLSpanElement>('[data-hm="locks-count"]');
    this.lockShutterRow = this.mustQuery<HTMLLIElement>('[data-hm="lock-shutter"]');
    this.lockShutterNote = this.mustQuery<HTMLSpanElement>('[data-hm="lock-shutter-note"]');
    this.lockChainRow = this.mustQuery<HTMLLIElement>('[data-hm="lock-chain"]');
    this.lockChainNote = this.mustQuery<HTMLSpanElement>('[data-hm="lock-chain-note"]');
    this.lockMainRow = this.mustQuery<HTMLLIElement>('[data-hm="lock-main"]');
    this.lockMainNote = this.mustQuery<HTMLSpanElement>('[data-hm="lock-main-note"]');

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

    this.selectedHintWrap = this.mustQuery<HTMLDivElement>('.hm-selected-hint');
    this.selectedDesc = this.mustQuery<HTMLSpanElement>('[data-hm="selected-desc"]');
    this.dropHint = this.mustQuery<HTMLSpanElement>('[data-hm="drop-hint"]');

    const slotButtons = Array.from(
      this.root.querySelectorAll<HTMLButtonElement>('.hm-inv-slot'),
    );
    const makeSlotRef = (idx: 0 | 1 | 2): SlotRefs => {
      const button = slotButtons[idx];
      return {
        button,
        icon: button.querySelector<HTMLSpanElement>('.hm-slot-icon')!,
        name: button.querySelector<HTMLSpanElement>('.hm-slot-name')!,
        renderedItem: undefined,
      };
    };
    this.slots = [makeSlotRef(0), makeSlotRef(1), makeSlotRef(2)];

    this.btnModeStandard = this.mustQuery<HTMLButtonElement>('#btn-mode-standard');
    this.btnModeCoop = this.mustQuery<HTMLButtonElement>('#btn-mode-coop');
    this.btnModeFree = this.mustQuery<HTMLButtonElement>('#btn-mode-free');
    this.btnStart = this.mustQuery<HTMLButtonElement>('#btn-start');
    this.btnStartLabel = this.mustQuery<HTMLSpanElement>('[data-hm="btn-start-label"]');
    this.menuModeHint = this.mustQuery<HTMLSpanElement>('[data-hm="menu-mode-hint"]');
    this.menuTopModeChip = this.mustQuery<HTMLSpanElement>('[data-hm="menu-top-mode"]');
    this.btnMenuGuideTop = this.mustQuery<HTMLButtonElement>('#btn-menu-guide-top');
    this.btnMenuGuide = this.mustQuery<HTMLButtonElement>('#btn-menu-guide');
    this.btnMenuMute = this.mustQuery<HTMLButtonElement>('#btn-menu-mute');
    this.btnMenuTouch = this.mustQuery<HTMLButtonElement>('#btn-menu-touch');
    this.btnMenuTouchLabel = this.mustQuery<HTMLSpanElement>('[data-hm="menu-touch-label"]');
    this.menuGuideModal = this.mustQuery<HTMLDivElement>('#menu-guide-modal');
    this.btnGuideClose = this.mustQuery<HTMLButtonElement>('#btn-guide-close');

    // Co-op modal & HUD queries
    this.coopModal = this.mustQuery<HTMLDivElement>('#menu-coop-modal');
    this.btnCoopClose = this.mustQuery<HTMLButtonElement>('#btn-coop-close');
    this.coopPreView = this.mustQuery<HTMLDivElement>('[data-hm="coop-pre-view"]');
    this.coopLobbyView = this.mustQuery<HTMLDivElement>('[data-hm="coop-lobby-view"]');
    this.coopNameInput = this.mustQuery<HTMLInputElement>('#coop-name-input');
    this.coopCodeInput = this.mustQuery<HTMLInputElement>('#coop-code-input');
    this.coopVoiceAttractsCreate = this.mustQuery<HTMLInputElement>('#coop-voice-attracts-create');
    this.btnCoopCreate = this.mustQuery<HTMLButtonElement>('#btn-coop-create');
    this.btnCoopJoin = this.mustQuery<HTMLButtonElement>('#btn-coop-join');
    this.coopModalError = this.mustQuery<HTMLDivElement>('[data-hm="coop-modal-error"]');
    this.coopRoomCodeEl = this.mustQuery<HTMLElement>('[data-hm="coop-room-code"]');
    this.coopPingEl = this.mustQuery<HTMLElement>('[data-hm="coop-ping"]');
    this.btnCoopCopyLink = this.mustQuery<HTMLButtonElement>('#btn-coop-copy-link');
    this.coopMembersList = this.mustQuery<HTMLDivElement>('[data-hm="coop-members-list"]');
    this.btnCoopLobbyMic = this.mustQuery<HTMLButtonElement>('#btn-coop-lobby-mic');
    this.coopLobbyMicBar = this.mustQuery<HTMLDivElement>('[data-hm="coop-lobby-mic-bar"]');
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
    this.downedBannerTimer = this.mustQuery<HTMLElement>('[data-hm="downed-timer"]');

    this.pauseSubEl = this.mustQuery<HTMLElement>('[data-hm="pause-sub"]');
    this.sensitivitySlider = this.mustQuery<HTMLInputElement>('#slider-sensitivity');
    this.sensitivityValue = this.mustQuery<HTMLSpanElement>('[data-hm="sensitivity-value"]');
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
    this.btnTouchDrop = this.mustQuery<HTMLButtonElement>('#btn-touch-drop');

    this.deathTitleEl = this.mustQuery<HTMLElement>('[data-hm="death-title"]');
    this.deathCauseEl = this.mustQuery<HTMLElement>('[data-hm="death-cause"]');
    this.deathTimeVal = this.mustQuery<HTMLElement>('[data-hm="death-time"]');
    this.deathLocksVal = this.mustQuery<HTMLElement>('[data-hm="death-locks"]');
    this.deathSpottedVal = this.mustQuery<HTMLElement>('[data-hm="death-spotted"]');
    this.winTitleEl = this.mustQuery<HTMLElement>('[data-hm="win-title"]');
    this.winDescEl = this.mustQuery<HTMLElement>('[data-hm="win-desc"]');
    this.winTimeVal = this.mustQuery<HTMLElement>('[data-hm="win-time"]');
    this.winSpottedVal = this.mustQuery<HTMLElement>('[data-hm="win-spotted"]');
    this.winLocksVal = this.mustQuery<HTMLElement>('[data-hm="win-locks"]');
    this.btnRestartWin = this.mustQuery<HTMLButtonElement>('#btn-restart-win');
    this.btnTryStandardWin = this.mustQuery<HTMLButtonElement>('#btn-try-standard-win');

    // Restore persisted player nickname & auto-fill invite room code from ?room=XXXX
    try {
      const savedName = window.localStorage.getItem('hm_player_name');
      if (savedName) this.coopNameInput.value = savedName.slice(0, 12);
    } catch {
      // Ignore storage errors
    }

    this.bindEvents();
    this.syncMenuModeSelection();
    this.applyPhaseVisibility('menu');
    this.setTouchMode(detectInitialTouchMode());

    if (typeof window !== 'undefined') {
      const inviteRoom = new URLSearchParams(window.location.search).get('room');
      if (inviteRoom && inviteRoom.trim().length >= 3) {
        this.coopCodeInput.value = inviteRoom.trim().toUpperCase().slice(0, 6);
        this.selectedMenuMode = 'coop';
        this.syncMenuModeSelection();
        this.setCoopModalOpen(true);
      }
    }
  }

  public setTouchMode(enabled: boolean): void {
    const next = Boolean(enabled);
    this.touchMode = next;
    this.root.classList.toggle('is-touch-mode', next);
    this.syncTouchToggleButton();
    this.syncTouchLayerVisibility();
    this.pointerPill.classList.toggle(
      'is-visible',
      this.currentPhase === 'playing' && !this.lastPointerLocked && !this.touchMode,
    );
    if (!next) {
      this.resetTouchInputs();
    }
  }

  public isTouchMode(): boolean {
    return this.touchMode;
  }

  public update(state: HUDStateSnapshot): void {
    this.currentSensitivity = clamp(state.sensitivity, 0.3, 2.5);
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

    const locksCleared =
      (state.locks.shutterOpen ? 1 : 0) +
      (state.locks.chainCut ? 1 : 0) +
      (state.locks.mainUnlocked ? 1 : 0);

    // Update ambient hiding & danger overlays during gameplay
    const isPlaying = state.phase === 'playing';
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
    this.modeBadge.classList.toggle('is-visible', isFreeMode || isCoopMode);
    this.modeBadge.classList.toggle('is-coop', isCoopMode);
    const modeBadgeText = isCoopMode ? '双人联机' : '自由';
    if (this.modeBadge.textContent !== modeBadgeText) {
      this.modeBadge.textContent = modeBadgeText;
    }

    if (isPlaying && !isFreeMode) {
      const floorGap =
        state.stalkerFloor !== undefined ? Math.abs(state.stalkerFloor - state.floor) : 0;
      const effectiveThreatDist = state.stalkerDistance + floorGap * 5.0;
      const distDanger =
        effectiveThreatDist < 12 ? clamp((12 - effectiveThreatDist) / 9.2, 0, 1) : 0;
      const inChase = state.stalkerState === 'chase' || state.stalkerState === 'attacking';
      const danger = inChase ? Math.max(distDanger, 0.58) : distDanger;
      this.dangerVignette.classList.add('is-active');
      this.dangerVignette.classList.toggle('is-chase', inChase);
      this.dangerVignette.style.setProperty('--hm-danger', danger.toFixed(3));
    } else {
      this.dangerVignette.classList.remove('is-active', 'is-chase');
      this.dangerVignette.style.setProperty('--hm-danger', '0');
    }

    // Update In-Game HUD elements when playing or paused
    if (isPlaying || state.phase === 'paused') {
      // Floor & room
      const floorText = `${state.floor}F`;
      if (this.floorBadge.textContent !== floorText) {
        this.floorBadge.textContent = floorText;
      }
      const cleanRoom = stripFloorPrefix(state.roomName, state.floor);
      if (this.roomLabel.textContent !== cleanRoom) {
        this.roomLabel.textContent = cleanRoom;
      }

      // 3-Lock Escape Checklist
      const countText = `${locksCleared} / 3`;
      if (this.locksCount.textContent !== countText) {
        this.locksCount.textContent = countText;
      }

      this.lockShutterRow.classList.toggle('is-done', state.locks.shutterOpen);
      this.lockShutterRow.classList.toggle(
        'is-progress',
        !state.locks.shutterOpen && state.fuseInstalled,
      );
      const shutterNote = state.locks.shutterOpen
        ? '已升起'
        : state.fuseInstalled
          ? '已装保险丝·待拉闸'
          : '需3F通电';
      if (this.lockShutterNote.textContent !== shutterNote) {
        this.lockShutterNote.textContent = shutterNote;
      }

      this.lockChainRow.classList.toggle('is-done', state.locks.chainCut);
      const chainNote = state.locks.chainCut ? '已剪断' : '需断线钳';
      if (this.lockChainNote.textContent !== chainNote) {
        this.lockChainNote.textContent = chainNote;
      }

      this.lockMainRow.classList.toggle('is-done', state.locks.mainUnlocked);
      this.lockMainRow.classList.toggle(
        'is-progress',
        !state.locks.mainUnlocked && state.crateOpened,
      );
      const mainNote = state.locks.mainUnlocked
        ? '已开锁'
        : state.crateOpened
          ? '木箱已撬开'
          : '需大门钥匙';
      if (this.lockMainNote.textContent !== mainNote) {
        this.lockMainNote.textContent = mainNote;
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
        if (this.interactLabel.textContent !== target.label) {
          this.interactLabel.textContent = target.label;
        }
        const sub = target.sublabel ?? '';
        if (this.interactSublabel.textContent !== sub) {
          this.interactSublabel.textContent = sub;
        }
        this.interactSublabel.classList.toggle('is-empty', sub.length === 0);
      } else {
        this.interactPrompt.classList.remove('is-visible', 'is-blocked');
      }

      // Touch Action Cluster dynamic labels & state highlights
      const touchInteractText = getTouchInteractLabel(target);
      if (this.touchInteractLabel.textContent !== touchInteractText) {
        this.touchInteractLabel.textContent = touchInteractText;
      }
      this.btnTouchInteract.classList.toggle('is-ready', Boolean(target?.canAct));
      this.btnTouchInteract.classList.toggle('is-blocked', Boolean(target && !target.canAct));

      this.btnTouchCrouch.classList.toggle('is-active', state.isCrouching);
      this.btnTouchCrouch.setAttribute('aria-pressed', String(state.isCrouching));

      this.btnTouchFlashlight.classList.toggle('is-active', state.flashlightOn);
      this.btnTouchFlashlight.setAttribute('aria-pressed', String(state.flashlightOn));

      const hasSelectedItem = state.inventory.selectedItem !== null;
      this.btnTouchDrop.classList.toggle('is-ready', hasSelectedItem);
      this.btnTouchDrop.classList.toggle('is-empty', !hasSelectedItem);

      // Vitals: Stamina
      const staminaPct =
        state.maxStamina > 0 ? clamp((state.stamina / state.maxStamina) * 100, 0, 100) : 0;
      this.staminaFill.style.width = `${staminaPct.toFixed(1)}%`;
      this.staminaWrap.classList.toggle('is-low', staminaPct < 25);
      this.staminaWrap.classList.toggle('is-warn', staminaPct >= 25 && staminaPct < 45);

      // Posture badge
      let postureText = '站立';
      let postureMode = 'stand';
      if (state.isHiding) {
        postureText =
          state.hidingType === 'wardrobe'
            ? '躲藏中·衣柜'
            : state.hidingType === 'bed'
              ? '躲藏中·床底'
              : '躲藏中·隐蔽处';
        postureMode = 'hiding';
      } else if (state.isCrouching) {
        postureText = '蹲伏静音';
        postureMode = 'crouch';
      }
      if (this.postureBadge.textContent !== postureText) {
        this.postureBadge.textContent = postureText;
      }
      if (this.postureBadge.dataset.mode !== postureMode) {
        this.postureBadge.dataset.mode = postureMode;
      }

      // Flashlight indicator
      const flashText = state.flashlightOn ? '[F] 手电: 开' : '[F] 手电: 关';
      if (this.flashlightBadge.textContent !== flashText) {
        this.flashlightBadge.textContent = flashText;
      }
      this.flashlightBadge.classList.toggle('is-on', state.flashlightOn);

      // Noise wave indicator
      const noise = clamp(state.noiseAlertLevel, 0, 1);
      const isNoisy = noise > 0.06;
      this.noiseIndicator.classList.toggle('is-active', isNoisy);
      this.noiseIndicator.classList.toggle('is-loud', noise > 0.52);
      const heights = [
        clamp(0.22 + noise * 0.78, 0.22, 1),
        clamp(0.28 + noise * 0.92, 0.28, 1),
        clamp(0.2 + noise * 0.72, 0.2, 1),
      ];
      for (let i = 0; i < this.noiseBars.length; i++) {
        this.noiseBars[i].style.transform = `scaleY(${heights[i].toFixed(2)})`;
      }

      // 3-Slot Inventory Bar
      for (let i = 0; i < 3; i++) {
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
            slotRef.name.textContent = '空';
          }
        }
      }

      const selectedItem = state.inventory.selectedItem;
      if (selectedItem) {
        const desc = ITEM_METADATA[selectedItem].shortDesc;
        if (this.selectedDesc.textContent !== desc) {
          this.selectedDesc.textContent = desc;
        }
        this.selectedHintWrap.classList.add('is-visible');
        this.dropHint.classList.add('is-visible');
      } else {
        this.selectedHintWrap.classList.remove('is-visible');
        this.dropHint.classList.remove('is-visible');
      }
    }

    // Update Pause Controls
    if (state.phase === 'paused') {
      const clampedSens = clamp(state.sensitivity, 0.3, 2.5);
      if (!this.sliderDragging) {
        const currentVal = Number.parseFloat(this.sensitivitySlider.value);
        if (Math.abs(currentVal - clampedSens) > 0.005) {
          this.sensitivitySlider.value = clampedSens.toFixed(2);
        }
      }
      const sensText = `${clampedSens.toFixed(2)}×`;
      if (this.sensitivityValue.textContent !== sensText) {
        this.sensitivityValue.textContent = sensText;
      }

      const muteText = state.muted ? '音效：已静音（点击开启）' : '音效：已开启（点击静音）';
      if (this.muteButton.textContent !== muteText) {
        this.muteButton.textContent = muteText;
      }
      this.muteButton.classList.toggle('is-muted', state.muted);
      this.muteButton.setAttribute('aria-pressed', String(state.muted));

      const pauseSubText = isCoopMode
        ? '联机对局进行中：注意暂停菜单不会冻结古宅中的追猎者！'
        : isFreeMode
          ? '自由探索模式（无追猎者），随时可切回标准模式。'
          : '屏住呼吸，黑暗中的脚步尚未远去。';
      if (this.pauseSubEl.textContent !== pauseSubText) {
        this.pauseSubEl.textContent = pauseSubText;
      }

      const switchLabel = isCoopMode
        ? '退出联机房间返回主界面'
        : isFreeMode
          ? '切为标准模式（开启追猎者）'
          : '切为自由模式（无追猎者）';
      if (this.modeSwitchPauseButton.textContent !== switchLabel) {
        this.modeSwitchPauseButton.textContent = switchLabel;
      }
      this.modeSwitchPauseButton.classList.toggle('is-free-target', !isFreeMode && !isCoopMode);

      this.syncTouchToggleButton();
    }

    // Update Death Screen stats
    if (state.phase === 'dead') {
      const deadTitle = isCoopMode ? '全员倒下 · 逃生失败' : '你死在了空宅之中';
      const deadCause = isCoopMode
        ? '两名探索者都倒在了古宅的阴影之中'
        : '追猎者的利刃终结了你的逃亡';
      if (this.deathTitleEl.textContent !== deadTitle) this.deathTitleEl.textContent = deadTitle;
      if (this.deathCauseEl.textContent !== deadCause) this.deathCauseEl.textContent = deadCause;

      const timeStr = formatDuration(state.elapsedSeconds);
      const locksStr = `${locksCleared} / 3`;
      const spottedStr = `${state.timesSpotted} 次`;
      if (this.deathTimeVal.textContent !== timeStr) this.deathTimeVal.textContent = timeStr;
      if (this.deathLocksVal.textContent !== locksStr) this.deathLocksVal.textContent = locksStr;
      if (this.deathSpottedVal.textContent !== spottedStr) {
        this.deathSpottedVal.textContent = spottedStr;
      }
    }

    // Update Escape Victory Screen stats
    if (state.phase === 'escaped') {
      const winTitle = isCoopMode
        ? '双人合作逃出生天！'
        : isFreeMode
          ? '自由探索通关！'
          : '成功逃离空宅！';
      const winDesc = isCoopMode
        ? '你们默契配合破解三道封锁，推开沉重的古宅大门，一起逃入了冰冷月色之中！'
        : isFreeMode
          ? '你已摸清三层古宅动线与三道门锁解法，准备好挑战持械追猎者了吗？'
          : '你推开沉重的古宅大门，冰冷的夜风迎面拂来，阴影彻底被甩在身后。';
      const restartWinText = isCoopMode
        ? '返回房间再来一局'
        : isFreeMode
          ? '再次自由探索'
          : '再次逃生';
      if (this.winTitleEl.textContent !== winTitle) this.winTitleEl.textContent = winTitle;
      if (this.winDescEl.textContent !== winDesc) this.winDescEl.textContent = winDesc;
      if (this.btnRestartWin.textContent !== restartWinText) {
        this.btnRestartWin.textContent = restartWinText;
      }
      this.btnTryStandardWin.classList.toggle('is-visible', isFreeMode);

      const timeStr = formatDuration(state.elapsedSeconds);
      const spottedStr = isFreeMode ? '无追猎者' : `${state.timesSpotted} 次`;
      const locksStr = `${locksCleared} / 3`;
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

    this.toastEl.textContent = message;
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

  private syncCoopUI(state: HUDStateSnapshot): void {
    const coop = state.coop;
    const isCoopMatch =
      state.mode === 'coop' && (state.phase === 'playing' || state.phase === 'paused');

    this.coopHudPanel.classList.toggle('is-visible', Boolean(isCoopMatch && coop));
    this.downedBanner.classList.toggle(
      'is-visible',
      Boolean(isCoopMatch && coop && coop.localDowned),
    );

    if (!coop) return;

    // 1. Sync In-Game Co-op Panel & Downed Banner
    if (isCoopMatch) {
      if (coop.localDowned) {
        const secs = String(Math.max(0, Math.ceil(coop.localBleedout)));
        if (this.downedBannerTimer.textContent !== secs) {
          this.downedBannerTimer.textContent = secs;
        }
      }

      const nameText = coop.teammateConnected ? coop.teammateName : '队友已断开';
      if (this.coopHudTeammateName.textContent !== nameText) {
        this.coopHudTeammateName.textContent = nameText;
      }

      const roomBadge = coop.roomCode ? `#${coop.roomCode}` : '联机';
      if (this.coopHudRoomChip.textContent !== roomBadge) {
        this.coopHudRoomChip.textContent = roomBadge;
      }

      const speaking = coop.remoteVoiceLevel > 0.08;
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
        locText = coop.teammateDowned
          ? `倒地呼救 ${Math.max(0, Math.ceil(coop.teammateBleedout))}s · ${coop.teammateFloor}F ${cleanRoom}`
          : `${coop.teammateFloor}F ${cleanRoom} · ${distM}m${speaking ? ' · 说话中' : ''}`;
      }
      if (this.coopHudTeammateLoc.textContent !== locText) {
        this.coopHudTeammateLoc.textContent = locText;
      }
      this.coopHudTeammateLoc.classList.toggle('is-downed', coop.teammateDowned);

      // Mic button & live RMS meter
      const micLive = coop.micEnabled && !coop.micMuted;
      this.btnHudMic.classList.toggle('is-live', micLive);
      this.btnHudMic.classList.toggle('is-muted', coop.micEnabled && coop.micMuted);
      const micLabel = !coop.micEnabled ? '[V] 开麦' : coop.micMuted ? '[V] 已静音' : '[V] 麦开';
      const micIcon = micLive ? MENU_SVG_ICONS.micOn : MENU_SVG_ICONS.micOff;
      const micHtml = `${micIcon}<span>${micLabel}</span>`;
      if (this.btnHudMic.dataset.key !== micLabel) {
        this.btnHudMic.dataset.key = micLabel;
        this.btnHudMic.innerHTML = micHtml;
      }
      this.hudMicBar.style.width = `${Math.round(clamp(coop.localVoiceLevel, 0, 1) * 100)}%`;

      const vmText = coop.voiceMode === 'spatial' ? '[B] 3D空间' : '[B] 全图对讲';
      if (this.btnHudVoiceMode.textContent !== vmText) {
        this.btnHudVoiceMode.textContent = vmText;
      }
      this.btnHudVoiceMode.classList.toggle('is-live', coop.voiceMode === 'spatial');
    }

    // 2. Sync Co-op Room Modal (Pre-Room vs In-Room Lobby)
    const inRoom = coop.status === 'in_room' && Boolean(coop.roomCode);
    this.coopPreView.classList.toggle('is-active', !inRoom);
    this.coopLobbyView.classList.toggle('is-active', inRoom);

    const errMsg = coop.roomError || coop.voiceError || '';
    this.coopModalError.classList.toggle('is-visible', errMsg.length > 0);
    if (this.coopModalError.textContent !== errMsg) {
      this.coopModalError.textContent = errMsg;
    }

    const connecting = coop.status === 'connecting';
    this.btnCoopCreate.disabled = connecting;
    this.btnCoopJoin.disabled = connecting;
    this.btnCoopCreate.textContent = connecting ? '连接服务器中...' : '创建双人房间';
    this.btnCoopJoin.textContent = connecting ? '连接中...' : '加入房间';

    if (inRoom && coop.roomCode) {
      this.lastCoopRoomCode = coop.roomCode;
      if (this.coopRoomCodeEl.textContent !== coop.roomCode) {
        this.coopRoomCodeEl.textContent = coop.roomCode;
      }
      const pingText = coop.pingMs !== null ? `服务器延迟 ${coop.pingMs} ms` : '已连接房间服务器';
      if (this.coopPingEl.textContent !== pingText) {
        this.coopPingEl.textContent = pingText;
      }

      const membersKey = coop.members.map((m) => `${m.peerId}:${m.name}:${m.role}`).join('|');
      if (membersKey !== this.lastCoopMembersKey) {
        this.lastCoopMembersKey = membersKey;
        const host = coop.members.find((m) => m.role === 'host');
        const guest = coop.members.find((m) => m.role === 'guest');
        const hostHtml = host
          ? `<div class="hm-coop-member-slot"><span>${this.escapeHtml(host.name)}</span><span class="hm-coop-role-tag">房主</span></div>`
          : `<div class="hm-coop-member-slot is-empty"><span>等待房主...</span></div>`;
        const guestHtml = guest
          ? `<div class="hm-coop-member-slot"><span>${this.escapeHtml(guest.name)}</span><span class="hm-coop-role-tag is-guest">已就绪</span></div>`
          : `<div class="hm-coop-member-slot is-empty"><span>等待队友加入房间...</span></div>`;
        this.coopMembersList.innerHTML = hostHtml + guestHtml;
      }

      // Lobby mic test & voice settings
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

      const lobbyVmText =
        coop.voiceMode === 'spatial' ? '语音：3D 近距空间' : '语音：全图对讲';
      if (this.btnCoopLobbyVoiceMode.textContent !== lobbyVmText) {
        this.btnCoopLobbyVoiceMode.textContent = lobbyVmText;
      }

      this.coopVoiceAttractsRoom.checked = coop.voiceAttractsStalker;
      this.coopVoiceAttractsRoom.disabled = coop.role !== 'host';

      const isHost = coop.role === 'host';
      const hasTwo = coop.members.length >= 2;
      this.btnCoopStartMatch.style.display = isHost ? '' : 'none';
      this.btnCoopStartMatch.disabled = !hasTwo;
      this.btnCoopStartMatch.textContent = hasTwo ? '开始双人逃生' : '等待队友加入 (1/2)';
      this.coopGuestWaitNote.classList.toggle('is-visible', !isHost);
    }
  }

  private escapeHtml(str: string): string {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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
    const rect = this.touchJoystick.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const maxRadius =
      rect.width > 0 ? Math.max(24, Math.min(46, rect.width * 0.36)) : 46;

    let dx = clientX - cx;
    let dy = clientY - cy;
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

  private syncMenuModeSelection(): void {
    const isStandard = this.selectedMenuMode === 'standard';
    const isCoop = this.selectedMenuMode === 'coop';
    const isFree = this.selectedMenuMode === 'free';

    this.btnModeStandard.classList.toggle('is-selected', isStandard);
    this.btnModeStandard.setAttribute('aria-pressed', String(isStandard));
    this.btnModeCoop.classList.toggle('is-selected', isCoop);
    this.btnModeCoop.setAttribute('aria-pressed', String(isCoop));
    this.btnModeFree.classList.toggle('is-selected', isFree);
    this.btnModeFree.setAttribute('aria-pressed', String(isFree));

    this.btnStartLabel.textContent = isCoop ? '双人联机房间' : '开始游戏';
    this.btnStart.classList.toggle('is-free-mode', isFree);
    this.btnStart.classList.toggle('is-coop-mode', isCoop);

    this.menuTopModeChip.textContent = isCoop
      ? '双人联机 · 3D语音'
      : isFree
        ? '自由探索模式'
        : '标准生存模式';
    this.menuTopModeChip.classList.toggle('is-free', isFree);
    this.menuTopModeChip.classList.toggle('is-coop', isCoop);

    this.menuModeHint.textContent = isCoop
      ? '双人合作分工解谜 · 倒地互救 · 3D 近距空间语音'
      : isFree
        ? '无追猎者干扰 · 安心熟悉路线与三道门锁'
        : '持械追猎者跨层巡逻 · 可藏衣柜与床底';
    this.callbacks.onMenuModeChange?.(this.selectedMenuMode);
  }

  private bindEvents(): void {
    const { signal } = this.abortController;

    const btnResume = this.mustQuery<HTMLButtonElement>('#btn-resume');
    const btnRestartPause = this.mustQuery<HTMLButtonElement>('#btn-restart-pause');
    const btnRestartDeath = this.mustQuery<HTMLButtonElement>('#btn-restart-death');
    const btnTryFreeDeath = this.mustQuery<HTMLButtonElement>('#btn-try-free-death');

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
        if (this.selectedMenuMode === 'coop') {
          this.setCoopModalOpen(true);
          return;
        }
        this.callbacks.onStartGame(this.selectedMenuMode);
      },
      { signal },
    );

    // Co-op Room Modal & Voice Controls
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
        this.callbacks.onCreateCoopRoom?.(name, this.coopVoiceAttractsCreate.checked);
      },
      { signal },
    );

    this.btnCoopJoin.addEventListener(
      'click',
      () => {
        this.btnCoopJoin.blur();
        const code = this.coopCodeInput.value.trim().toUpperCase();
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
        if (navigator.clipboard?.writeText) {
          void navigator.clipboard
            .writeText(shareUrl)
            .then(() => this.showToast(`已复制邀请链接（房间 ${this.lastCoopRoomCode}）`, 'success'))
            .catch(() => this.showToast(`房间码：${this.lastCoopRoomCode}`, 'info'));
        } else {
          this.showToast(`房间码：${this.lastCoopRoomCode}`, 'info');
        }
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
      this.callbacks.onSendQuickPing?.('gather');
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
        if (this.currentMode === 'coop') {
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

    btnTryFreeDeath.addEventListener(
      'click',
      () => {
        btnTryFreeDeath.blur();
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
    bindRestart(btnRestartDeath);
    bindRestart(this.btnRestartWin);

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

    this.sensitivitySlider.addEventListener(
      'pointerdown',
      () => {
        this.sliderDragging = true;
      },
      { signal },
    );

    window.addEventListener(
      'pointerup',
      () => {
        this.sliderDragging = false;
      },
      { signal },
    );

    this.sensitivitySlider.addEventListener(
      'input',
      () => {
        const raw = Number.parseFloat(this.sensitivitySlider.value);
        const value = clamp(Number.isFinite(raw) ? raw : 1.0, 0.3, 2.5);
        this.currentSensitivity = value;
        this.sensitivityValue.textContent = `${value.toFixed(2)}×`;
        this.callbacks.onSensitivityChange(value);
      },
      { signal },
    );

    for (let i = 0; i < 3; i++) {
      const slotIndex = i as 0 | 1 | 2;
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
        this.callbacks.onTouchInteract?.();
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
      if (this.currentPhase === 'playing') {
        this.callbacks.onTouchCrouch?.();
      }
    });

    this.bindTouchAction(this.btnTouchFlashlight, () => {
      if (this.currentPhase === 'playing') {
        this.callbacks.onTouchFlashlight?.();
      }
    });

    this.bindTouchAction(this.btnTouchDrop, () => {
      if (this.currentPhase === 'playing') {
        this.callbacks.onTouchDrop?.();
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

        const dx = clamp(ev.clientX - this.lookLastX, -80, 80);
        const dy = clamp(ev.clientY - this.lookLastY, -80, 80);
        this.lookLastX = ev.clientX;
        this.lookLastY = ev.clientY;

        if (dx !== 0 || dy !== 0) {
          this.callbacks.onTouchLook?.(
            -dx * 0.0052 * this.currentSensitivity,
            -dy * 0.0046 * this.currentSensitivity,
          );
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

  private buildMarkup(): string {
    return `
      <!-- Atmospheric Overlays -->
      <div class="hm-danger-vignette" aria-hidden="true"></div>

      <div class="hm-wardrobe-overlay" aria-hidden="true">
        <div class="hm-wardrobe-frame-top"></div>
        <div class="hm-wardrobe-slats hm-wardrobe-slats-left"></div>
        <div class="hm-wardrobe-slats hm-wardrobe-slats-right"></div>
        <div class="hm-wardrobe-frame-bottom"></div>
      </div>

      <div class="hm-underhide-overlay" aria-hidden="true"></div>

      <!-- Jump Scare Overlay -->
      <div class="hm-jumpscare-overlay" aria-hidden="true">
        <div class="hm-jumpscare-strobe"></div>
        <div class="hm-jumpscare-silhouette">
          <svg viewBox="0 0 400 400" fill="none">
            <path d="M95 400 C102 310 120 265 152 246 C140 218 144 170 166 138 C178 119 190 112 200 112 C210 112 222 119 234 138 C256 170 260 218 248 246 C280 265 298 310 305 400 Z" fill="#050203"/>
            <ellipse cx="182" cy="176" rx="9" ry="4.5" fill="#f7e8d4"/>
            <ellipse cx="218" cy="176" rx="9" ry="4.5" fill="#f7e8d4"/>
            <circle cx="182" cy="176" r="2.5" fill="#9c0c14"/>
            <circle cx="218" cy="176" r="2.5" fill="#9c0c14"/>
            <path d="M174 214 Q200 232 226 214 Q200 222 174 214 Z" fill="#4f0409"/>
          </svg>
        </div>
        <svg class="hm-jumpscare-slashes" viewBox="0 0 1000 600" preserveAspectRatio="none">
          <path class="hm-slash hm-slash-1" d="M120 40 L890 520" />
          <path class="hm-slash hm-slash-2" d="M840 55 L170 545" />
          <path class="hm-slash hm-slash-3" d="M210 15 L930 430" />
        </svg>
      </div>

      <!-- In-Game HUD -->
      <section class="hm-hud" aria-label="游戏状态栏">
        <!-- Mobile Multi-Touch Controls Layer -->
        <div id="touch-controls-layer" class="hm-touch-layer" aria-label="触控操作区">
          <div id="touch-look-zone" class="hm-touch-look-zone" aria-hidden="true"></div>

          <button id="btn-touch-pause" type="button" class="hm-touch-pause" aria-label="暂停游戏">
            <span class="hm-touch-pause-icon" aria-hidden="true">⏸</span>
            <span>暂停</span>
          </button>

          <div id="touch-joystick" class="hm-touch-joystick" role="application" aria-label="移动摇杆">
            <span class="hm-joy-tick hm-joy-tick-n" aria-hidden="true"></span>
            <span class="hm-joy-tick hm-joy-tick-s" aria-hidden="true"></span>
            <span class="hm-joy-tick hm-joy-tick-w" aria-hidden="true"></span>
            <span class="hm-joy-tick hm-joy-tick-e" aria-hidden="true"></span>
            <div id="touch-joystick-knob" class="hm-touch-joystick-knob" aria-hidden="true"></div>
          </div>

          <div class="hm-touch-actions" role="group" aria-label="动作按键">
            <button id="btn-touch-interact" type="button" class="hm-touch-btn hm-touch-interact">
              <span class="hm-touch-btn-icon">${TOUCH_BTN_ICONS.interact}</span>
              <span class="hm-touch-btn-label" data-hm="touch-interact-label">交互</span>
            </button>

            <button
              id="btn-touch-sprint"
              type="button"
              class="hm-touch-btn hm-touch-sprint"
              aria-pressed="false"
            >
              <span class="hm-touch-btn-icon">${TOUCH_BTN_ICONS.sprint}</span>
              <span class="hm-touch-btn-label">奔跑</span>
            </button>

            <button
              id="btn-touch-crouch"
              type="button"
              class="hm-touch-btn hm-touch-crouch"
              aria-pressed="false"
            >
              <span class="hm-touch-btn-icon">${TOUCH_BTN_ICONS.crouch}</span>
              <span class="hm-touch-btn-label">蹲伏</span>
            </button>

            <button
              id="btn-touch-flashlight"
              type="button"
              class="hm-touch-btn hm-touch-flashlight is-active"
              aria-pressed="true"
            >
              <span class="hm-touch-btn-icon">${TOUCH_BTN_ICONS.flashlight}</span>
              <span class="hm-touch-btn-label">手电</span>
            </button>

            <button
              id="btn-touch-drop"
              type="button"
              class="hm-touch-btn hm-touch-drop is-empty"
            >
              <span class="hm-touch-btn-icon">${TOUCH_BTN_ICONS.drop}</span>
              <span class="hm-touch-btn-label">丢弃</span>
            </button>
          </div>
        </div>

        <div class="hm-status-panel">
          <div class="hm-location-row">
            <span class="hm-floor-badge" data-hm="floor-badge">1F</span>
            <span class="hm-room-label" data-hm="room-label">大门前厅</span>
            <span class="hm-mode-badge" data-hm="mode-badge">自由</span>
          </div>
          <div class="hm-checklist-header">
            <span>大门三道封锁</span>
            <span class="hm-locks-count" data-hm="locks-count">0 / 3</span>
          </div>
          <ul class="hm-lock-list">
            <li class="hm-lock-item" data-hm="lock-shutter">
              <span class="hm-lock-mark" aria-hidden="true"></span>
              <span class="hm-lock-name">防盗铁闸</span>
              <span class="hm-lock-note" data-hm="lock-shutter-note">需3F通电</span>
            </li>
            <li class="hm-lock-item" data-hm="lock-chain">
              <span class="hm-lock-mark" aria-hidden="true"></span>
              <span class="hm-lock-name">铁链挂锁</span>
              <span class="hm-lock-note" data-hm="lock-chain-note">需断线钳</span>
            </li>
            <li class="hm-lock-item" data-hm="lock-main">
              <span class="hm-lock-mark" aria-hidden="true"></span>
              <span class="hm-lock-name">主门锁芯</span>
              <span class="hm-lock-note" data-hm="lock-main-note">需大门钥匙</span>
            </li>
          </ul>
        </div>

        <div class="hm-top-center">
          <div class="hm-pointer-pill">点击画面锁定鼠标视角 · 方向键亦可转向 · Esc 暂停</div>
          <div class="hm-toast" role="status" aria-live="polite" data-tone="info"></div>
        </div>

        <div class="hm-reticle-wrap">
          <div class="hm-crosshair" aria-hidden="true"></div>
          <div class="hm-interact-prompt">
            <div class="hm-interact-label" data-hm="interact-label"></div>
            <div class="hm-interact-sublabel is-empty" data-hm="interact-sublabel"></div>
          </div>
        </div>

        <div class="hm-vitals-panel">
          <div class="hm-stamina-wrap">
            <div class="hm-stamina-head">
              <span>体力</span>
              <div class="hm-noise-indicator" data-hm="noise-indicator" title="当前声响">
                <span class="hm-noise-label">声响</span>
                <span class="hm-noise-bars" aria-hidden="true">
                  <span class="hm-noise-bar"></span>
                  <span class="hm-noise-bar"></span>
                  <span class="hm-noise-bar"></span>
                </span>
              </div>
            </div>
            <div class="hm-stamina-track">
              <div class="hm-stamina-fill" data-hm="stamina-fill" style="width: 100%"></div>
            </div>
          </div>
          <div class="hm-badges-row">
            <span class="hm-badge hm-posture-badge" data-hm="posture-badge" data-mode="stand">站立</span>
            <span class="hm-badge hm-flashlight-badge is-on" data-hm="flashlight-badge">[F] 手电: 开</span>
          </div>
        </div>

        <div class="hm-coop-panel" aria-label="双人联机与语音状态">
          <div class="hm-coop-hud-top">
            <div class="hm-coop-teammate-row">
              <span class="hm-coop-hud-dot" data-hm="coop-hud-dot" aria-hidden="true"></span>
              <span class="hm-coop-hud-name" data-hm="coop-hud-name">队友</span>
            </div>
            <span class="hm-coop-hud-room" data-hm="coop-hud-room">联机</span>
          </div>
          <div class="hm-coop-hud-loc" data-hm="coop-hud-loc">1F 大门前厅 · 1m</div>
          <div class="hm-coop-hud-actions">
            <button id="btn-hud-mic" type="button" class="hm-coop-mini-btn" title="切换麦克风 (V)">
              ${MENU_SVG_ICONS.micOff}<span>[V] 开麦</span>
            </button>
            <button id="btn-hud-voice-mode" type="button" class="hm-coop-mini-btn is-live" title="切换 3D 近距空间语音 / 全图对讲 (B)">
              [B] 3D空间
            </button>
            <button id="btn-hud-ping" type="button" class="hm-coop-mini-btn" title="发送位置集合信号 (Q)">
              [Q] 信号
            </button>
          </div>
          <div class="hm-hud-mic-track" aria-hidden="true">
            <div class="hm-hud-mic-fill" data-hm="hud-mic-bar"></div>
          </div>
        </div>

        <div class="hm-downed-banner" role="alert">
          你已被追猎者击倒！剩余 <strong data-hm="downed-timer">45</strong> 秒 · 呼唤队友靠近按 [E] 救援
        </div>

        <div class="hm-inventory-wrap">
          <div class="hm-selected-hint">
            <span class="hm-selected-desc" data-hm="selected-desc"></span>
            <span class="hm-drop-hint" data-hm="drop-hint">[G] 丢弃引怪</span>
          </div>
          <div class="hm-inventory-bar" role="group" aria-label="物品栏">
            <button type="button" class="hm-inv-slot is-selected" data-slot="0">
              <span class="hm-slot-key">1</span>
              <span class="hm-slot-icon"></span>
              <span class="hm-slot-name">空</span>
            </button>
            <button type="button" class="hm-inv-slot" data-slot="1">
              <span class="hm-slot-key">2</span>
              <span class="hm-slot-icon"></span>
              <span class="hm-slot-name">空</span>
            </button>
            <button type="button" class="hm-inv-slot" data-slot="2">
              <span class="hm-slot-key">3</span>
              <span class="hm-slot-icon"></span>
              <span class="hm-slot-name">空</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Title / Start Screen (Frameless Live-3D Horror Lobby) -->
      <section class="hm-overlay hm-screen-menu" aria-label="开始界面">
        <header class="hm-lobby-topbar">
          <div class="hm-lobby-pill">
            <span class="hm-lobby-dot" aria-hidden="true"></span>
            <span>三层阴暗古宅 · 潜行逃生</span>
          </div>

          <div class="hm-lobby-tools">
            <span class="hm-lobby-mode-chip" data-hm="menu-top-mode">标准生存模式</span>
            <button
              id="btn-menu-guide-top"
              type="button"
              class="hm-lobby-icon-btn"
              title="逃生说明与操作"
              aria-label="打开逃生说明"
            >
              ${MENU_SVG_ICONS.guide}
            </button>
            <button
              id="btn-menu-mute"
              type="button"
              class="hm-lobby-icon-btn"
              title="点击静音"
              aria-label="切换音效开关"
              aria-pressed="false"
            >
              ${MENU_SVG_ICONS.soundOn}
            </button>
          </div>
        </header>

        <div class="hm-lobby-hero">
          <div class="hm-hero-title-row">
            <span class="hm-hero-crest" aria-hidden="true">${MENU_SVG_ICONS.crest}</span>
            <h1 class="hm-hero-title" data-text="HOLLOW MANOR">HOLLOW MANOR</h1>
          </div>
          <div class="hm-hero-divider" aria-hidden="true">
            <span class="hm-hero-line"></span>
            <span class="hm-hero-blood-drop"></span>
            <span class="hm-hero-line"></span>
          </div>
          <div class="hm-hero-subtitle">空 宅 逃 生</div>
        </div>

        <div class="hm-lobby-dock">
          <div class="hm-lobby-mode-capsule" role="group" aria-label="选择游戏模式">
            <button
              id="btn-mode-standard"
              type="button"
              class="hm-capsule-tab is-selected"
              aria-pressed="true"
            >
              <span class="hm-tab-icon">${MENU_SVG_ICONS.standard}</span>
              <span>标准模式 · 追猎者</span>
            </button>
            <button
              id="btn-mode-coop"
              type="button"
              class="hm-capsule-tab hm-capsule-tab-coop"
              aria-pressed="false"
            >
              <span class="hm-tab-icon">${MENU_SVG_ICONS.coop}</span>
              <span>双人联机 · 3D语音</span>
            </button>
            <button
              id="btn-mode-free"
              type="button"
              class="hm-capsule-tab hm-capsule-tab-free"
              aria-pressed="false"
            >
              <span class="hm-tab-icon">${MENU_SVG_ICONS.free}</span>
              <span>自由模式 · 无追猎者</span>
            </button>
          </div>

          <div class="hm-lobby-info-row">
            <span class="hm-lobby-info-pill">逃生三锁：防盗铁闸 · 铁链挂锁 · 主门锁芯</span>
            <span class="hm-lobby-info-pill hm-lobby-info-hint" data-hm="menu-mode-hint">
              持械追猎者跨层巡逻 · 可藏衣柜与床底
            </span>
          </div>

          <div class="hm-lobby-action-row">
            <button id="btn-menu-guide" type="button" class="hm-lobby-side-btn">
              <span class="hm-side-icon">${MENU_SVG_ICONS.guide}</span>
              <span>逃生说明</span>
            </button>
            <button id="btn-start" type="button" class="hm-lobby-start-btn">
              <span data-hm="btn-start-label">开始游戏</span>
              <span class="hm-start-icon">${MENU_SVG_ICONS.playKey}</span>
            </button>
            <button
              id="btn-menu-touch"
              type="button"
              class="hm-lobby-side-btn"
              aria-pressed="false"
            >
              <span class="hm-side-icon">${MENU_SVG_ICONS.touch}</span>
              <span data-hm="menu-touch-label">触控：关</span>
            </button>
          </div>
        </div>

        <!-- 2P Co-op Room & 3D Voice Lobby Modal -->
        <div
          id="menu-coop-modal"
          class="hm-coop-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="coop-modal-title"
          aria-hidden="true"
        >
          <div class="hm-coop-card">
            <div class="hm-guide-header">
              <div>
                <div class="hm-guide-eyebrow">2P CO-OP · 3D PROXIMITY VOICE</div>
                <h2 id="coop-modal-title" class="hm-guide-title">双人合作逃生房间</h2>
              </div>
              <button
                id="btn-coop-close"
                type="button"
                class="hm-guide-close"
                aria-label="关闭联机窗口"
              >
                ✕
              </button>
            </div>

            <!-- View 1: Create or Join Room -->
            <div class="hm-coop-view is-active" data-hm="coop-pre-view">
              <div class="hm-coop-name-row">
                <label for="coop-name-input">你的昵称</label>
                <input
                  id="coop-name-input"
                  class="hm-coop-input"
                  type="text"
                  maxlength="12"
                  placeholder="探索者"
                  value="探索者"
                />
              </div>

              <div class="hm-coop-split">
                <div class="hm-coop-box">
                  <h3>创建新房间</h3>
                  <p>生成 4 位房间码与邀请链接，分享给好友一键进房，房主控制开局与语音规则。</p>
                  <label class="hm-coop-toggle-row">
                    <input id="coop-voice-attracts-create" type="checkbox" checked />
                    <span>尖叫引怪（大声说话吸引追猎者）</span>
                  </label>
                  <button id="btn-coop-create" type="button" class="hm-btn hm-btn-primary">
                    创建双人房间
                  </button>
                </div>

                <div class="hm-coop-box">
                  <h3>加入好友房间</h3>
                  <p>输入好友发来的 4 位房间码，立即加入同一栋古宅分工逃生。</p>
                  <input
                    id="coop-code-input"
                    class="hm-coop-input hm-coop-code-input"
                    type="text"
                    maxlength="6"
                    placeholder="房间码"
                    autocomplete="off"
                  />
                  <button id="btn-coop-join" type="button" class="hm-btn hm-btn-secondary">
                    加入房间
                  </button>
                </div>
              </div>
            </div>

            <!-- View 2: Inside Waiting Room -->
            <div class="hm-coop-view" data-hm="coop-lobby-view">
              <div class="hm-coop-room-banner">
                <div>
                  <div class="hm-coop-room-code-label">房间码 · 分享给好友</div>
                  <div class="hm-coop-room-code" data-hm="coop-room-code">----</div>
                  <div class="hm-coop-ping" data-hm="coop-ping">已连接房间服务器</div>
                </div>
                <button id="btn-coop-copy-link" type="button" class="hm-btn hm-btn-secondary">
                  复制邀请链接
                </button>
              </div>

              <div class="hm-coop-members" data-hm="coop-members-list"></div>

              <div class="hm-coop-voice-box">
                <div class="hm-coop-voice-controls">
                  <button id="btn-coop-lobby-mic" type="button" class="hm-coop-mini-btn">
                    开启麦克风试音
                  </button>
                  <button id="btn-coop-lobby-voice-mode" type="button" class="hm-coop-mini-btn is-live">
                    语音：3D 近距空间
                  </button>
                  <div class="hm-mic-meter" title="实时麦克风音量">
                    <div class="hm-mic-meter-fill" data-hm="coop-lobby-mic-bar"></div>
                  </div>
                </div>
                <label class="hm-coop-toggle-row">
                  <input id="coop-voice-attracts-room" type="checkbox" checked />
                  <span>尖叫引怪：麦克风音量过大时吸引追猎者跨层赶来（房主可调）</span>
                </label>
              </div>

              <div class="hm-coop-footer">
                <button id="btn-coop-leave" type="button" class="hm-btn hm-btn-ghost">
                  离开房间
                </button>
                <div class="hm-coop-guest-wait" data-hm="coop-guest-wait">
                  等待房主开始游戏...
                </div>
                <button id="btn-coop-start-match" type="button" class="hm-btn hm-btn-primary" disabled>
                  等待队友加入 (1/2)
                </button>
              </div>
            </div>

            <div class="hm-coop-error" data-hm="coop-modal-error" role="alert"></div>
          </div>
        </div>

        <!-- Dismissible Survival Guide Modal -->
        <div
          id="menu-guide-modal"
          class="hm-guide-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          aria-hidden="true"
        >
          <div class="hm-guide-card">
            <div class="hm-guide-header">
              <div>
                <div class="hm-guide-eyebrow">SURVIVAL MANUAL</div>
                <h2 id="guide-modal-title" class="hm-guide-title">空宅逃生指南</h2>
              </div>
              <button
                id="btn-guide-close"
                type="button"
                class="hm-guide-close"
                aria-label="关闭说明"
              >
                ✕
              </button>
            </div>

            <p class="hm-guide-intro">
              楼上木地板正吱呀作响——在提刀追猎者循声而来之前，破解一楼大门的三重封锁，逃出生天。支持单人潜行、双人合作（含 3D 空间语音与倒地互救）以及移动端触控。
            </p>

            <div class="hm-briefing-grid">
              <div class="hm-briefing-box">
                <h3 class="hm-briefing-heading">逃生三锁</h3>
                <ol class="hm-objective-list">
                  <li><strong>3F 配电箱升铁闸</strong><span>搜寻 2F 保险丝合闸通电，升起一楼防盗铁闸</span></li>
                  <li><strong>3F 断线钳剪铁链</strong><span>在阁楼寻获断线钳，剪断大门上的铁链挂锁</span></li>
                  <li><strong>1F 撬棍开 2F 木箱取钥匙</strong><span>撬开二楼书房封死木箱，取大门钥匙开锁</span></li>
                </ol>
              </div>
              <div class="hm-briefing-box">
                <h3 class="hm-briefing-heading">生存与联机操作</h3>
                <div class="hm-controls-list">
                  <div class="hm-ctrl-row"><kbd>W A S D</kbd><span>移动脚步</span></div>
                  <div class="hm-ctrl-row"><kbd>Shift</kbd><span>奔跑（耗体力且发声）</span></div>
                  <div class="hm-ctrl-row"><kbd>C / Ctrl</kbd><span>蹲下潜行 / 钻桌底</span></div>
                  <div class="hm-ctrl-row"><kbd>F</kbd><span>开关手电筒</span></div>
                  <div class="hm-ctrl-row"><kbd>E</kbd><span>交互 / 躲藏 / 扶起倒地队友</span></div>
                  <div class="hm-ctrl-row"><kbd>1 - 3 / G</kbd><span>切换或丢弃物品引怪</span></div>
                  <div class="hm-ctrl-row"><kbd>V / B</kbd><span>联机开麦静音 / 切 3D 近距与对讲</span></div>
                  <div class="hm-ctrl-row"><kbd>Q / Esc</kbd><span>发送定位信号 / 暂停菜单</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Pause Overlay -->
      <section class="hm-overlay hm-screen-pause" aria-label="暂停菜单">
        <div class="hm-modal-card hm-pause-card">
          <h2 class="hm-modal-title">已暂停</h2>
          <p class="hm-modal-sub" data-hm="pause-sub">屏住呼吸，黑暗中的脚步尚未远去。</p>

          <div class="hm-setting-group">
            <div class="hm-setting-row">
              <label for="slider-sensitivity">视角灵敏度</label>
              <span class="hm-setting-val" data-hm="sensitivity-value">1.00×</span>
            </div>
            <input
              id="slider-sensitivity"
              class="hm-slider"
              type="range"
              min="0.3"
              max="2.5"
              step="0.05"
              value="1.00"
            />
          </div>

          <div class="hm-setting-group hm-setting-toggles">
            <button id="btn-mute" type="button" class="hm-btn hm-btn-ghost" aria-pressed="false">
              音效：已开启（点击静音）
            </button>
            <button id="btn-touch-toggle" type="button" class="hm-btn hm-btn-ghost" aria-pressed="false">
              触控按键: 关闭
            </button>
            <button id="btn-mode-switch-pause" type="button" class="hm-btn hm-btn-ghost hm-btn-mode-switch">
              切为自由模式（无追猎者）
            </button>
          </div>

          <div class="hm-modal-actions">
            <button id="btn-resume" type="button" class="hm-btn hm-btn-primary">继续潜行</button>
            <button id="btn-restart-pause" type="button" class="hm-btn hm-btn-secondary">重新开始</button>
          </div>
        </div>
      </section>

      <!-- Death Screen -->
      <section class="hm-overlay hm-screen-dead" aria-label="死亡结算">
        <div class="hm-modal-card hm-dead-card">
          <div class="hm-dead-eyebrow">狩猎终结</div>
          <h2 class="hm-dead-title" data-hm="death-title">你死在了空宅之中</h2>
          <p class="hm-dead-cause" data-hm="death-cause">追猎者的利刃终结了你的逃亡</p>

          <div class="hm-stats-grid">
            <div class="hm-stat-item">
              <span class="hm-stat-label">存活时间</span>
              <strong class="hm-stat-value" data-hm="death-time">00:00</strong>
            </div>
            <div class="hm-stat-item">
              <span class="hm-stat-label">已解门锁</span>
              <strong class="hm-stat-value" data-hm="death-locks">0 / 3</strong>
            </div>
            <div class="hm-stat-item">
              <span class="hm-stat-label">被发现次数</span>
              <strong class="hm-stat-value" data-hm="death-spotted">0 次</strong>
            </div>
          </div>

          <div class="hm-modal-actions">
            <button id="btn-restart-death" type="button" class="hm-btn hm-btn-danger">重新挑战</button>
            <button id="btn-try-free-death" type="button" class="hm-btn hm-btn-free-alt">自由模式熟悉地图</button>
          </div>
        </div>
      </section>

      <!-- Escape Victory Screen -->
      <section class="hm-overlay hm-screen-escaped" aria-label="逃脱成功">
        <div class="hm-modal-card hm-win-card">
          <div class="hm-win-eyebrow">月色破雾 · 生还归来</div>
          <h2 class="hm-win-title" data-hm="win-title">成功逃离空宅！</h2>
          <p class="hm-win-desc" data-hm="win-desc">你推开沉重的古宅大门，冰冷的夜风迎面拂来，阴影彻底被甩在身后。</p>

          <div class="hm-stats-grid hm-stats-moonlight">
            <div class="hm-stat-item">
              <span class="hm-stat-label">通关耗时</span>
              <strong class="hm-stat-value" data-hm="win-time">00:00</strong>
            </div>
            <div class="hm-stat-item">
              <span class="hm-stat-label">被发现次数</span>
              <strong class="hm-stat-value" data-hm="win-spotted">0 次</strong>
            </div>
            <div class="hm-stat-item">
              <span class="hm-stat-label">已解除门锁</span>
              <strong class="hm-stat-value" data-hm="win-locks">3 / 3</strong>
            </div>
          </div>

          <div class="hm-modal-actions">
            <button id="btn-restart-win" type="button" class="hm-btn hm-btn-moonlight">再次逃生</button>
            <button id="btn-try-standard-win" type="button" class="hm-btn hm-btn-primary hm-btn-conditional">
              挑战标准模式（开启追猎者）
            </button>
          </div>
        </div>
      </section>
    `;
  }
}
