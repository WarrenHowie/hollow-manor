import { isWeaponItem, ITEM_METADATA } from '../core/constants.ts';
import { clamp, formatFloorLabel } from '../core/math.ts';
import type {
  FloorNumber,
  GameMode,
  GamePhase,
  GraphicsQuality,
  HUDStateSnapshot,
  InteractTarget,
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
  valve_wheel: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <circle cx="16" cy="16" r="9.5" stroke="currentColor" stroke-width="2.6"/>
    <circle cx="16" cy="16" r="2.6" fill="currentColor"/>
    <path d="M16 6.5V25.5M6.5 16H25.5M9.5 9.5L22.5 22.5M22.5 9.5L9.5 22.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,
  cellar_key: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <circle cx="10.5" cy="16" r="4.6" stroke="currentColor" stroke-width="2.2"/>
    <path d="M15.1 16H27.5M21 16V21M25 16V20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
  </svg>`,
  crossbow: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M6 22L24 10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M14 6C19.5 8 23.5 12 26 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M14 6L12 18L26 18" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2 2"/>
    <path d="M22 8.5L27 8L24.5 12.5" fill="currentColor"/>
  </svg>`,
  shotgun: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M4.5 20.5L11 17.5L27.5 11.5" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
    <path d="M12.5 19.5L28 13.8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    <path d="M4.5 20.5L6.5 24.5L12 21.5" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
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
  versus: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M4 16L14.5 5.5M12 4.5L15.5 4.5L15.5 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M16 16L5.5 5.5M8 4.5L4.5 4.5L4.5 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  micOn: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="7.2" y="2.8" width="5.6" height="9.2" rx="2.8" stroke="currentColor" stroke-width="1.6"/>
    <path d="M4.8 9.8C4.8 12.8 7.1 15 10 15C12.9 15 15.2 12.8 15.2 9.8M10 15V17.6M7.4 17.6H12.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,
  micOff: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="7.2" y="2.8" width="5.6" height="9.2" rx="2.8" stroke="currentColor" stroke-width="1.6"/>
    <path d="M4.8 9.8C4.8 12.8 7.1 15 10 15C12.9 15 15.2 12.8 15.2 9.8M10 15V17.6M3.5 3.5L16.5 16.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`,
  settings: `<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="10" cy="10" r="2.7" stroke="currentColor" stroke-width="1.5"/>
    <path d="M10 2.5V4.4M10 15.6V17.5M2.5 10H4.4M15.6 10H17.5M4.7 4.7L6.1 6.1M13.9 13.9L15.3 15.3M15.3 4.7L13.9 6.1M6.1 13.9L4.7 15.3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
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
  const mobileUa =
    typeof navigator !== 'undefined' &&
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
  return coarse || maxPoints > 0 || mobileUa;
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
    case 'check_hide':
      return '搜查';
    case 'crate':
      return '撬箱';
    case 'breaker':
      return '配电';
    case 'revive':
      return '救援';
    case 'bookcase':
      return '暗门';
    case 'boarded':
      return '撬木板';
    case 'chute':
      return '滑道';
    case 'steam_valve':
      return '关阀';
    case 'sewer_gate':
      return '开栅';
    case 'sewer_exit':
      return target.label.includes('钻出') ? '逃生' : '破网';
    case 'crawl_tunnel':
      return '蹲钻';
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

function stripFloorPrefix(roomName: string, floor: FloorNumber): string {
  const prefix = `${formatFloorLabel(floor)} `;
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
  private readonly slots: [SlotRefs, SlotRefs, SlotRefs];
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
    this.root.innerHTML = this.buildMarkup();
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
    if (changed) {
      this.callbacks.onTouchModeChange?.(next);
    }
  }

  public setLandscapeStage(forcedLandscape: boolean, stageWidth: number, stageHeight: number): void {
    this.forcedLandscape = forcedLandscape;
    this.stageWidth = Math.max(320, stageWidth);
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

      // Dual-Ending Escape Checklist (auto-surfaces B1 Sewer progress when on B1!)
      const countText = inBasement ? `暗渠 ${sewerStepsCleared}/3` : `${locksCleared} / ${totalMainLocks}`;
      if (this.locksCount.textContent !== countText) {
        this.locksCount.textContent = countText;
      }

      const chip1Done = inBasement ? Boolean(sewer?.steamCleared) : state.locks.shutterOpen;
      const chip2Done = inBasement ? Boolean(sewer?.gateUnlocked) : state.locks.chainCut;
      const chip3Done = inBasement ? Boolean(sewer?.grateBroken) : state.locks.mainUnlocked;
      const chip1Txt = inBasement ? '蒸汽' : '电闸';
      const chip2Txt = inBasement ? '铁栅' : '铁链';
      const chip3Txt = inBasement ? '铁网' : coopBoltNeeded && !state.locks.coopBoltReleased ? '主锁·总栓' : '主锁';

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
      this.lastHasInteractTarget = target !== null;
      this.lastSelectedWeapon = selectedWeaponItem !== null;
      const touchInteractText =
        !target && selectedWeaponItem ? '开火' : getTouchInteractLabel(target);
      if (this.touchInteractLabel.textContent !== touchInteractText) {
        this.touchInteractLabel.textContent = touchInteractText;
      }
      this.btnTouchInteract.classList.toggle('is-ready', Boolean(target?.canAct));
      this.btnTouchInteract.classList.toggle('is-weapon-ready', !target && Boolean(selectedWeaponItem));
      this.btnTouchInteract.classList.toggle('is-blocked', Boolean(target && !target.canAct));

      this.btnTouchCrouch.classList.toggle('is-active', state.isCrouching);
      const crouchPressedStr = String(state.isCrouching);
      if (this.lastTouchCrouchPressed !== crouchPressedStr) {
        this.lastTouchCrouchPressed = crouchPressedStr;
        this.btnTouchCrouch.setAttribute('aria-pressed', crouchPressedStr);
      }

      const touchFlashText = isStalkerRole ? '斩击' : '手电';
      if (this.touchFlashlightLabel.textContent !== touchFlashText) {
        this.touchFlashlightLabel.textContent = touchFlashText;
      }
      this.btnTouchFlashlight.classList.toggle(
        'is-active',
        isStalkerRole ? (state.coop?.stalkerAttackCooldown ?? 0) <= 0 : state.flashlightOn,
      );
      const flashPressedStr = String(isStalkerRole ? false : state.flashlightOn);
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

      // Flashlight indicator
      const flashText = isStalkerRole
        ? '血月暗视: 常开'
        : state.flashlightOn
          ? '[F] 手电: 开'
          : '[F] 手电: 关';
      if (this.flashlightBadge.textContent !== flashText) {
        this.flashlightBadge.textContent = flashText;
      }
      this.flashlightBadge.classList.toggle('is-on', isStalkerRole || state.flashlightOn);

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

      // 3-Slot Inventory Bar (Slots 1-2 = Puzzle Tools, Slot 3 = Dedicated Weapon Slot)
      const ammoMap = state.inventory.weaponAmmo;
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
            slotRef.name.textContent = i === 2 ? '武器槽' : '空';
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
        const desc = isWep
          ? this.touchMode
            ? `${ITEM_METADATA[selectedItem].shortDesc} · 点击「开火」射击`
            : `${ITEM_METADATA[selectedItem].shortDesc} · [左键/空格] 开火`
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

    // Update Escape / Victory Screen stats (supports Dual Endings: Main Exit A & B1 Sewer Exit B!)
    if (state.phase === 'escaped') {
      const isSewerEnding = state.escapeEnding === 'sewer_exit';
      const winEyebrow =
        isVersusMode && isStalkerRole
          ? '血月终局 · 猎杀完胜'
          : isSewerEnding
            ? '第二结局 · 地下暗渠脱险'
            : '第一结局 · 正门破雾生还';
      const winTitle =
        isVersusMode && isStalkerRole
          ? '猎杀成功！'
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
          : isSewerEnding
            ? '你深入 B1 地下室切断高压蒸汽、打开地牢铁栅并破开排水铁网，顺着冰冷月色下的地下暗渠悄然逃离了空谷凶宅！'
            : isVersusMode
              ? '你在真人追猎者的步步紧逼下破解大门封锁，推开正门逃出生天！'
              : isCoopMode
                ? '你们默契配合破解全部封锁与地下总栓，推开沉重的古宅大门，一起逃入了冰冷月色之中！'
                : isFreeMode
                  ? '你已摸清四层古宅、密道与双逃生结局路线，准备好挑战持械追猎者了吗？'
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
      const locksStr = isSewerEnding ? `暗渠 ${sewerStepsCleared}/3` : `${locksCleared} / ${totalMainLocks}`;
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
    const sensText = `${clampedSens.toFixed(2)}×`;

    if (!this.sliderDragging) {
      for (const slider of [this.sensitivitySlider, this.menuSensitivitySlider]) {
        const currentVal = Number.parseFloat(slider.value);
        if (Math.abs(currentVal - clampedSens) > 0.005) {
          slider.value = clampedSens.toFixed(2);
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
      const roomBadge =
        coop.channel === 'p2p'
          ? `直连${coop.pingMs ? ` ${coop.pingMs}ms` : ''}`
          : coop.roomCode
            ? `#${coop.roomCode}`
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
            (coop.stalkerLastNoiseText ? `声源：${coop.stalkerLastNoiseText}` : '倾听声响或按 [R] 感知');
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
          this.btnHudPing.style.display = '';
          const sensePrefix = this.touchMode ? '' : '[R] ';
          const senseText =
            coop.stalkerSenseCooldown > 0.1
              ? `${sensePrefix}${Math.ceil(coop.stalkerSenseCooldown)}s`
              : `${sensePrefix}直觉`;
          if (this.btnHudPing.textContent !== senseText) {
            this.btnHudPing.textContent = senseText;
          }
          this.btnHudPing.classList.toggle('is-live', coop.stalkerSenseCooldown <= 0.1);
        } else {
          this.btnHudPing.style.display = 'none';
        }
      } else {
        this.btnHudPing.style.display = '';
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
      const isHostWait = coop.p2pStep === 'host_waiting_answer';
      const isGuestWait = coop.p2pStep === 'guest_waiting_connect';
      const isGathering = coop.p2pStep === 'gathering';
      this.coopP2PIdleBox.classList.toggle('is-active', !isHostWait && !isGuestWait);
      this.coopP2PHostBox.classList.toggle('is-active', isHostWait);
      this.coopP2PGuestBox.classList.toggle('is-active', isGuestWait);

      this.btnP2PCreate.disabled = isGathering;
      this.btnP2PJoin.disabled = isGathering;
      this.btnP2PCreate.textContent = isGathering ? '正在生成邀请口令...' : '生成邀请口令';
      this.btnP2PJoin.textContent = isGathering ? '正在生成应答口令...' : '生成应答口令';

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
      const channelTagText =
        coop.channel === 'p2p' ? '通道 B · 免代理直连' : '通道 A · 房间码直连';
      if (this.coopRoomChannelTag.textContent !== channelTagText) {
        this.coopRoomChannelTag.textContent = channelTagText;
      }
      this.coopRoomChannelTag.classList.toggle('is-p2p', coop.channel === 'p2p');

      if (this.coopRoomCodeEl.textContent !== coop.roomCode) {
        this.coopRoomCodeEl.textContent = coop.roomCode;
      }
      const pingText =
        coop.channel === 'p2p'
          ? coop.pingMs !== null
            ? `点对点直连延迟 ${coop.pingMs} ms`
            : '点对点免代理直连已建立'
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
          ? `<div class="hm-coop-member-slot"><span>${this.escapeHtml(host.name)}</span><span class="hm-coop-role-tag ${hostRoleClass}">${hostRoleLabel}</span></div>`
          : `<div class="hm-coop-member-slot is-empty"><span>等待房主...</span></div>`;
        const guestHtml = guest
          ? `<div class="hm-coop-member-slot"><span>${this.escapeHtml(guest.name)}</span><span class="hm-coop-role-tag ${guestRoleClass}">${guestRoleLabel}</span></div>`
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

  private buildMarkup(): string {
    return `
      <!-- Atmospheric Overlays -->
      <div class="hm-danger-vignette" aria-hidden="true"></div>
      <div class="hm-stun-overlay" aria-hidden="true"></div>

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

      <div class="hm-fps-pill" data-hm="fps-pill" aria-live="off">60 FPS · 均衡</div>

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
              <span class="hm-touch-btn-label" data-hm="touch-flashlight-label">手电</span>
            </button>

            <button
              id="btn-touch-drop"
              type="button"
              class="hm-touch-btn hm-touch-drop is-empty"
            >
              <span class="hm-touch-btn-icon">${TOUCH_BTN_ICONS.drop}</span>
              <span class="hm-touch-btn-label" data-hm="touch-drop-label">丢弃</span>
            </button>
          </div>
        </div>

        <div class="hm-status-panel" title="点击展开或收起逃生三锁详情">
          <div class="hm-location-row">
            <span class="hm-floor-badge" data-hm="floor-badge">1F</span>
            <span class="hm-room-label" data-hm="room-label">大门前厅</span>
            <span class="hm-mode-badge" data-hm="mode-badge">自由</span>
            <span class="hm-locks-count hm-locks-count-inline" data-hm="locks-count">0 / 3</span>
          </div>
          <div class="hm-lock-chips" aria-label="大门三锁简览">
            <span class="hm-lock-chip" data-hm="chip-shutter">电闸</span>
            <span class="hm-lock-chip" data-hm="chip-chain">铁链</span>
            <span class="hm-lock-chip" data-hm="chip-main">主锁</span>
          </div>
          <div class="hm-status-details">
            <div class="hm-checklist-header">
              <span data-hm="checklist-title">大门三道封锁</span>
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
              <li class="hm-lock-item hm-lock-item-sewer" data-hm="lock-sewer">
                <span class="hm-lock-mark" aria-hidden="true"></span>
                <span class="hm-lock-name">B1 暗渠线</span>
                <span class="hm-lock-note" data-hm="lock-sewer-note">需B1手轮关蒸汽</span>
              </li>
            </ul>
          </div>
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
          你已被追猎者击倒！剩余 <strong data-hm="downed-timer">45</strong> 秒 · <span data-hm="downed-hint">呼唤队友靠近按 [E] 救援</span>
        </div>

        <div class="hm-headstart-banner" role="status">
          <span data-hm="headstart-text">猎杀准备倒计时：5 秒</span>
        </div>

        <div class="hm-stalker-action-bar" aria-label="追猎者动作提示">
          <span class="hm-stalker-chip is-ready" data-hm="stalker-attack-chip">[左键/空格] 挥刀斩击 · 就绪</span>
          <span class="hm-stalker-chip">[E] 开门 / 搜查衣柜与床底</span>
          <span class="hm-stalker-chip" data-hm="stalker-sense-chip">[R] 猎手直觉 · 就绪</span>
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
            <button type="button" class="hm-inv-slot hm-inv-slot-weapon" data-slot="2">
              <span class="hm-slot-key">3·武</span>
              <span class="hm-slot-icon"></span>
              <span class="hm-slot-name">武器槽</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Title / Start Screen (Frameless Live-3D Horror Lobby) -->
      <section class="hm-overlay hm-screen-menu" aria-label="开始界面">
        <header class="hm-lobby-topbar">
          <div class="hm-lobby-pill">
            <span class="hm-lobby-dot" aria-hidden="true"></span>
            <span>四层阴暗古宅 · 密道与双结局逃生</span>
          </div>

          <div class="hm-lobby-tools">
            <span class="hm-lobby-mode-chip" data-hm="menu-top-mode">标准生存模式</span>
            <button
              id="btn-menu-settings-top"
              type="button"
              class="hm-lobby-icon-btn"
              title="画质、灵敏度与帧率设置"
              aria-label="打开设置"
            >
              ${MENU_SVG_ICONS.settings}
            </button>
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
              <span>标准模式</span>
            </button>
            <button
              id="btn-mode-coop"
              type="button"
              class="hm-capsule-tab hm-capsule-tab-coop"
              aria-pressed="false"
            >
              <span class="hm-tab-icon">${MENU_SVG_ICONS.coop}</span>
              <span>双人合作</span>
            </button>
            <button
              id="btn-mode-versus"
              type="button"
              class="hm-capsule-tab hm-capsule-tab-versus"
              aria-pressed="false"
            >
              <span class="hm-tab-icon">${MENU_SVG_ICONS.versus}</span>
              <span>1v1 对抗</span>
            </button>
            <button
              id="btn-mode-free"
              type="button"
              class="hm-capsule-tab hm-capsule-tab-free"
              aria-pressed="false"
            >
              <span class="hm-tab-icon">${MENU_SVG_ICONS.free}</span>
              <span>自由探索</span>
            </button>
          </div>

          <div class="hm-lobby-info-row">
            <span class="hm-lobby-info-pill">双结局逃生：1F 正门三锁 · B1 地下暗渠</span>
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

        <!-- Multiplayer Room Modal (2P Co-op & 1v1 Versus · Channel A & Option B Direct) -->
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
                <div class="hm-guide-eyebrow">MULTIPLAYER · 2P CO-OP &amp; 1V1 VERSUS</div>
                <h2 id="coop-modal-title" class="hm-guide-title">双人联机与 1v1 对抗房间</h2>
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
              <div class="hm-channel-switcher" role="group" aria-label="选择联机通道">
                <button id="btn-channel-ws" type="button" class="hm-channel-tab is-selected" aria-pressed="true">
                  <strong>通道 A · 房间码服务器</strong>
                  <span>4 位房间码一键进房 · 不可达自动切 B</span>
                </button>
                <button id="btn-channel-p2p" type="button" class="hm-channel-tab" aria-pressed="false">
                  <strong>通道 B · 免代理直连</strong>
                  <span>纯静态无需服务器 · 国内未挂代理直连</span>
                </button>
              </div>

              <div class="hm-coop-fallback-banner" data-hm="coop-fallback-banner" role="status"></div>

              <div class="hm-coop-setup-bar">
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
                <div class="hm-pre-mode-row" role="group" aria-label="房间玩法">
                  <button id="btn-pre-mode-coop" type="button" class="hm-mode-pill is-selected" aria-pressed="true">
                    双人合作逃生
                  </button>
                  <button id="btn-pre-mode-versus" type="button" class="hm-mode-pill hm-mode-pill-versus" aria-pressed="false">
                    1v1 追逃对抗
                  </button>
                </div>
              </div>

              <label class="hm-coop-toggle-row hm-coop-pre-voice-opt">
                <input id="coop-voice-attracts-create" type="checkbox" checked />
                <span>尖叫引怪（大声说话会惊动追猎者或暴露声源）</span>
              </label>

              <!-- Channel A: 4-Digit Room Code Server -->
              <div class="hm-channel-pane is-active" data-hm="coop-channel-ws">
                <div class="hm-coop-split">
                  <div class="hm-coop-box">
                    <h3>创建新房间</h3>
                    <p>生成 4 位房间码与邀请链接，分享给好友一键进房，房主可随时切换玩法与阵营。</p>
                    <button id="btn-coop-create" type="button" class="hm-btn hm-btn-primary">
                      创建联机房间
                    </button>
                  </div>

                  <div class="hm-coop-box">
                    <h3>加入好友房间</h3>
                    <p>输入好友发来的 4 位房间码（或直接粘贴通道 B 邀请口令自动识别）。</p>
                    <input
                      id="coop-code-input"
                      class="hm-coop-input hm-coop-code-input"
                      type="text"
                      maxlength="4096"
                      placeholder="4 位房间码"
                      autocomplete="off"
                    />
                    <button id="btn-coop-join" type="button" class="hm-btn hm-btn-secondary">
                      加入房间
                    </button>
                  </div>
                </div>
              </div>

              <!-- Channel B: Serverless Direct Handshake -->
              <div class="hm-channel-pane" data-hm="coop-channel-p2p">
                <div class="hm-p2p-stage is-active" data-hm="coop-p2p-idle">
                  <div class="hm-coop-split">
                    <div class="hm-coop-box">
                      <h3>① 房主创建免代理直连</h3>
                      <p>无需房间服务器，点击生成「邀请口令」发给微信/QQ 好友，对方发回应答口令即可直连。</p>
                      <button id="btn-p2p-create" type="button" class="hm-btn hm-btn-primary">
                        生成邀请口令
                      </button>
                    </div>

                    <div class="hm-coop-box">
                      <h3>② 好友粘贴口令加入</h3>
                      <p>粘贴房主发来的邀请口令（HMO 开头，可整段聊天复制），生成应答口令发回。</p>
                      <textarea
                        id="coop-p2p-offer-input"
                        class="hm-coop-textarea"
                        rows="3"
                        placeholder="粘贴房主的邀请口令 (HMO...)"
                      ></textarea>
                      <button id="btn-p2p-join" type="button" class="hm-btn hm-btn-secondary">
                        生成应答口令
                      </button>
                    </div>
                  </div>
                </div>

                <div class="hm-p2p-stage" data-hm="coop-p2p-host">
                  <div class="hm-p2p-step-box">
                    <div class="hm-p2p-step-title">步骤 1 / 2 · 复制以下「邀请口令」发给好友</div>
                    <textarea id="coop-p2p-offer-output" class="hm-coop-textarea hm-coop-token-out" rows="3" readonly></textarea>
                    <div class="hm-p2p-btn-row">
                      <button id="btn-p2p-copy-offer" type="button" class="hm-btn hm-btn-secondary">复制邀请口令</button>
                      <button id="btn-p2p-copy-offer-link" type="button" class="hm-btn hm-btn-ghost">复制直连链接</button>
                    </div>
                  </div>
                  <div class="hm-p2p-step-box">
                    <div class="hm-p2p-step-title">步骤 2 / 2 · 粘贴好友发回的「应答口令」完成连接</div>
                    <textarea
                      id="coop-p2p-answer-input"
                      class="hm-coop-textarea"
                      rows="2"
                      placeholder="粘贴好友发回的应答口令 (HMA...)"
                    ></textarea>
                    <div class="hm-p2p-btn-row">
                      <button id="btn-p2p-cancel-host" type="button" class="hm-btn hm-btn-ghost">取消</button>
                      <button id="btn-p2p-accept-answer" type="button" class="hm-btn hm-btn-primary">确认连接</button>
                    </div>
                  </div>
                </div>

                <div class="hm-p2p-stage" data-hm="coop-p2p-guest">
                  <div class="hm-p2p-step-box">
                    <div class="hm-p2p-step-title">已生成「应答口令」· 复制发回给房主，等待房主确认即可进房</div>
                    <textarea id="coop-p2p-answer-output" class="hm-coop-textarea hm-coop-token-out" rows="3" readonly></textarea>
                    <div class="hm-p2p-btn-row">
                      <button id="btn-p2p-cancel-guest" type="button" class="hm-btn hm-btn-ghost">取消返回</button>
                      <button id="btn-p2p-copy-answer" type="button" class="hm-btn hm-btn-primary">复制应答口令</button>
                    </div>
                    <div class="hm-p2p-wait-hint">保持此窗口打开，房主粘贴后将自动建立直连并进入等待房间...</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- View 2: Inside Waiting Room -->
            <div class="hm-coop-view" data-hm="coop-lobby-view">
              <div class="hm-coop-room-banner">
                <div>
                  <div class="hm-coop-room-meta-row">
                    <span class="hm-coop-room-code-label">房间码</span>
                    <span class="hm-coop-channel-tag" data-hm="coop-room-channel-tag">通道 A · 房间码直连</span>
                  </div>
                  <div class="hm-coop-room-code" data-hm="coop-room-code">----</div>
                  <div class="hm-coop-ping" data-hm="coop-ping">已连接房间服务器</div>
                </div>
                <button id="btn-coop-copy-link" type="button" class="hm-btn hm-btn-secondary">
                  复制邀请链接
                </button>
              </div>

              <div class="hm-lobby-match-bar">
                <div class="hm-lobby-match-pills" role="group" aria-label="对局玩法">
                  <button id="btn-lobby-mode-coop" type="button" class="hm-mode-pill is-selected">
                    双人合作逃生
                  </button>
                  <button id="btn-lobby-mode-versus" type="button" class="hm-mode-pill hm-mode-pill-versus">
                    1v1 追逃对抗
                  </button>
                </div>
                <button id="btn-lobby-swap-roles" type="button" class="hm-coop-mini-btn hm-swap-role-btn">
                  ⇄ 互换阵营
                </button>
              </div>

              <div class="hm-coop-members" data-hm="coop-members-list"></div>

              <div class="hm-coop-voice-box">
                <div class="hm-coop-voice-status-row">
                  <span class="hm-coop-voice-status" data-hm="coop-lobby-voice-status">等待好友进房建立语音</span>
                </div>
                <div class="hm-coop-voice-controls">
                  <button id="btn-coop-lobby-mic" type="button" class="hm-coop-mini-btn">
                    开启麦克风试音
                  </button>
                  <button id="btn-coop-lobby-voice-mode" type="button" class="hm-coop-mini-btn is-live">
                    语音：3D 近距空间
                  </button>
                </div>
                <div class="hm-voice-meters-grid">
                  <div class="hm-voice-meter-item">
                    <span>我方麦克风</span>
                    <div class="hm-mic-meter" title="我方实时麦克风音量">
                      <div class="hm-mic-meter-fill" data-hm="coop-lobby-mic-bar"></div>
                    </div>
                  </div>
                  <div class="hm-voice-meter-item">
                    <span>对方语音接收</span>
                    <div class="hm-mic-meter" title="对方实时语音音量">
                      <div class="hm-mic-meter-fill hm-mic-meter-remote" data-hm="coop-lobby-remote-bar"></div>
                    </div>
                  </div>
                </div>
                <label class="hm-coop-toggle-row">
                  <input id="coop-voice-attracts-room" type="checkbox" checked />
                  <span>尖叫引怪：麦克风音量过大时惊动追猎者 / 暴露声源（房主可调）</span>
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
                  等待好友加入 (1/2)
                </button>
              </div>
            </div>

            <div class="hm-coop-error" data-hm="coop-modal-error" role="alert"></div>
          </div>
        </div>

        <!-- Main Lobby Quick Settings Modal (Sensitivity, Auto-Accel & Graphics Quality) -->
        <div
          id="menu-settings-modal"
          class="hm-guide-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="settings-modal-title"
          aria-hidden="true"
        >
          <div class="hm-guide-card hm-settings-card">
            <div class="hm-guide-header">
              <div>
                <div class="hm-guide-eyebrow">CONTROLS &amp; PERFORMANCE</div>
                <h2 id="settings-modal-title" class="hm-guide-title">操控灵敏度与画质设置</h2>
              </div>
              <button
                id="btn-settings-close"
                type="button"
                class="hm-guide-close"
                aria-label="关闭设置"
              >
                ✕
              </button>
            </div>

            <div class="hm-setting-group">
              <div class="hm-setting-row">
                <label for="slider-menu-sensitivity">视角 / 滑屏灵敏度</label>
                <span class="hm-setting-val" data-hm="menu-sensitivity-value">1.25×</span>
              </div>
              <input
                id="slider-menu-sensitivity"
                class="hm-slider"
                type="range"
                min="0.4"
                max="3.0"
                step="0.05"
                value="1.25"
              />
              <div class="hm-preset-row" role="group" aria-label="灵敏度快捷档位">
                <button type="button" class="hm-preset-chip" data-sens-preset="0.7">低 0.7×</button>
                <button type="button" class="hm-preset-chip" data-sens-preset="1.2">标准 1.2×</button>
                <button type="button" class="hm-preset-chip" data-sens-preset="1.8">高 1.8×</button>
                <button type="button" class="hm-preset-chip" data-sens-preset="2.4">极速 2.4×</button>
              </div>
            </div>

            <div class="hm-setting-group">
              <div class="hm-setting-row">
                <span>画质与帧率档位</span>
                <span class="hm-setting-hint">手机端推荐「流畅」稳 60 帧</span>
              </div>
              <div class="hm-quality-row" role="group" aria-label="画质档位">
                <button type="button" class="hm-preset-chip" data-quality="low">流畅 · 60帧优先</button>
                <button type="button" class="hm-preset-chip" data-quality="medium">均衡</button>
                <button type="button" class="hm-preset-chip" data-quality="high">高清</button>
              </div>
            </div>

            <div class="hm-setting-group hm-setting-toggles">
              <button id="btn-menu-auto-accel" type="button" class="hm-btn hm-btn-ghost is-active" aria-pressed="true">
                滑屏自适应加速：开启
              </button>
              <button id="btn-menu-show-fps" type="button" class="hm-btn hm-btn-ghost" aria-pressed="false">
                帧率显示：关闭
              </button>
            </div>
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
              四层阴森古宅（B1 地下室至 3F 阁楼）暗藏旋转暗门、低矮爬行暗道、木板封路捷径与 3F 滑槽退路。在追猎者逼近之前，选择任一逃生路线突破封锁，或寻获防身武器反制脱身。支持单人潜行、双人合作与 1v1 追逃对抗。
            </p>

            <div class="hm-briefing-grid">
              <div class="hm-briefing-box">
                <h3 class="hm-briefing-heading">双逃生路线与防身反制</h3>
                <ol class="hm-objective-list">
                  <li><strong>结局一 · 1F 正门逃生</strong><span>装保险丝拉 3F 配电闸（1.8 秒蓄能预警，可走东北滑槽撤至 1F）、剪断大门铁链、撬开 2F 木箱取钥匙；双人合作还需关闭 B1 蒸汽阀卸除机械总栓</span></li>
                  <li><strong>结局二 · B1 地下暗渠</strong><span>用阀门手轮关闭 B1 锅炉房高压蒸汽阀，拿地窖铁钥开暗渠铁门，再用断线钳或撬棍破开排水栅栏逃生</span></li>
                  <li><strong>防身武器与暗道</strong><span>3 号专属武器栏可装配静音「古董麻醉手弩」或高威「双管猎枪」（可震退追猎者并轰开封板捷径）；下蹲可钻过 3 处低矮暗道，书房暗柜后藏有秘密密室</span></li>
                  <li><strong>1v1 追逃对抗</strong><span>1 人扮演追猎者（左键/空格挥刀、E 搜查躲藏点、R 猎手直觉），1 人扮演 2 血逃生者（可借 3F 滑槽、暗道与防身武器周旋）</span></li>
                </ol>
              </div>
              <div class="hm-briefing-box">
                <h3 class="hm-briefing-heading">生存与联机操作</h3>
                <div class="hm-controls-list">
                  <div class="hm-ctrl-row"><kbd>W A S D</kbd><span>移动脚步</span></div>
                  <div class="hm-ctrl-row"><kbd>Shift</kbd><span>奔跑（耗体力且发声）</span></div>
                  <div class="hm-ctrl-row"><kbd>C / Ctrl</kbd><span>蹲下潜行 / 钻桌底与暗道</span></div>
                  <div class="hm-ctrl-row"><kbd>F</kbd><span>开关手电筒</span></div>
                  <div class="hm-ctrl-row"><kbd>E</kbd><span>交互 / 躲藏 / 滑槽 / 救援 / 搜查</span></div>
                  <div class="hm-ctrl-row"><kbd>左键 / 空格</kbd><span>逃生者开火（3 号武器栏）/ 追猎者挥刀</span></div>
                  <div class="hm-ctrl-row"><kbd>1-2 / 3 / G</kbd><span>工具栏 / 武器栏 / 丢弃诱敌</span></div>
                  <div class="hm-ctrl-row"><kbd>V / B / Q / R</kbd><span>开麦静音 / 3D与对讲 / 信号 / 猎手直觉</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Pause Overlay -->
      <section class="hm-overlay hm-screen-pause" aria-label="暂停菜单">
        <div class="hm-modal-card hm-pause-card">
          <div class="hm-pause-header">
            <h2 class="hm-modal-title">已暂停</h2>
            <p class="hm-modal-sub" data-hm="pause-sub">屏住呼吸，黑暗中的脚步尚未远去。</p>
          </div>

          <div class="hm-pause-body">
            <div class="hm-pause-col-left">
              <div class="hm-setting-group">
                <div class="hm-setting-row">
                  <label for="slider-sensitivity">视角 / 滑屏灵敏度</label>
                  <span class="hm-setting-val" data-hm="sensitivity-value">1.25×</span>
                </div>
                <input
                  id="slider-sensitivity"
                  class="hm-slider"
                  type="range"
                  min="0.4"
                  max="3.0"
                  step="0.05"
                  value="1.25"
                />
                <div class="hm-preset-row" role="group" aria-label="灵敏度快捷档位">
                  <button type="button" class="hm-preset-chip" data-sens-preset="0.7">低 0.7×</button>
                  <button type="button" class="hm-preset-chip" data-sens-preset="1.2">标准 1.2×</button>
                  <button type="button" class="hm-preset-chip" data-sens-preset="1.8">高 1.8×</button>
                  <button type="button" class="hm-preset-chip" data-sens-preset="2.4">极速 2.4×</button>
                </div>
              </div>

              <div class="hm-setting-group">
                <div class="hm-setting-row">
                  <span>画质与帧率档位</span>
                  <span class="hm-setting-hint">手机端推荐「流畅」</span>
                </div>
                <div class="hm-quality-row" role="group" aria-label="画质档位">
                  <button type="button" class="hm-preset-chip" data-quality="low">流畅</button>
                  <button type="button" class="hm-preset-chip" data-quality="medium">均衡</button>
                  <button type="button" class="hm-preset-chip" data-quality="high">高清</button>
                </div>
              </div>
            </div>

            <div class="hm-pause-col-right">
              <div class="hm-setting-group hm-setting-toggles">
                <button id="btn-pause-auto-accel" type="button" class="hm-btn hm-btn-ghost is-active" aria-pressed="true">
                  自适应加速：开
                </button>
                <button id="btn-pause-show-fps" type="button" class="hm-btn hm-btn-ghost" aria-pressed="false">
                  帧率显示：关
                </button>
                <button id="btn-mute" type="button" class="hm-btn hm-btn-ghost" aria-pressed="false">
                  音效：开启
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
                <div class="hm-modal-actions-row">
                  <button id="btn-restart-pause" type="button" class="hm-btn hm-btn-secondary">重新开始</button>
                  <button id="btn-menu-pause" type="button" class="hm-btn hm-btn-ghost">返回主界面</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Death Screen -->
      <section class="hm-overlay hm-screen-dead" aria-label="死亡结算">
        <div class="hm-modal-card hm-dead-card">
          <div class="hm-dead-eyebrow" data-hm="death-eyebrow">狩猎终结</div>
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
            <div class="hm-modal-actions-row">
              <button id="btn-try-free-death" type="button" class="hm-btn hm-btn-free-alt">自由模式熟悉地图</button>
              <button id="btn-menu-death" type="button" class="hm-btn hm-btn-ghost">返回主界面</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Escape Victory Screen -->
      <section class="hm-overlay hm-screen-escaped" aria-label="逃脱成功">
        <div class="hm-modal-card hm-win-card">
          <div class="hm-win-eyebrow" data-hm="win-eyebrow">月色破雾 · 生还归来</div>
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
            <button id="btn-menu-win" type="button" class="hm-btn hm-btn-ghost">返回主界面</button>
          </div>
        </div>
      </section>
    `;
  }
}
