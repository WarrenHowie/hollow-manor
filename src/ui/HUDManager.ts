import { ITEM_METADATA } from '../core/constants.ts';
import { clamp } from '../core/math.ts';
import type { GamePhase, HUDStateSnapshot, ItemId, UICallbacks } from '../core/types.ts';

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

  // Pause controls
  private readonly sensitivitySlider: HTMLInputElement;
  private readonly sensitivityValue: HTMLSpanElement;
  private readonly muteButton: HTMLButtonElement;

  // Death & Win stat values
  private readonly deathTimeVal: HTMLElement;
  private readonly deathLocksVal: HTMLElement;
  private readonly deathSpottedVal: HTMLElement;
  private readonly winTimeVal: HTMLElement;
  private readonly winSpottedVal: HTMLElement;
  private readonly winLocksVal: HTMLElement;

  // Internal state & timers
  private currentPhase: GamePhase | null = null;
  private toastTimer: number | null = null;
  private jumpScareTimer: number | null = null;
  private manualJumpScareActive = false;
  private sliderDragging = false;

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

    this.sensitivitySlider = this.mustQuery<HTMLInputElement>('#slider-sensitivity');
    this.sensitivityValue = this.mustQuery<HTMLSpanElement>('[data-hm="sensitivity-value"]');
    this.muteButton = this.mustQuery<HTMLButtonElement>('#btn-mute');

    this.deathTimeVal = this.mustQuery<HTMLElement>('[data-hm="death-time"]');
    this.deathLocksVal = this.mustQuery<HTMLElement>('[data-hm="death-locks"]');
    this.deathSpottedVal = this.mustQuery<HTMLElement>('[data-hm="death-spotted"]');
    this.winTimeVal = this.mustQuery<HTMLElement>('[data-hm="win-time"]');
    this.winSpottedVal = this.mustQuery<HTMLElement>('[data-hm="win-spotted"]');
    this.winLocksVal = this.mustQuery<HTMLElement>('[data-hm="win-locks"]');

    this.bindEvents();
    this.applyPhaseVisibility('menu');
  }

  public update(state: HUDStateSnapshot): void {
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
    const showUnderHide = isPlaying && state.isHiding && state.hidingType === 'under_furniture';
    this.wardrobeOverlay.classList.toggle('is-active', showWardrobe);
    this.underHideOverlay.classList.toggle('is-active', showUnderHide);

    if (isPlaying) {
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

      // Pointer-Lock reminder pill
      this.pointerPill.classList.toggle('is-visible', isPlaying && !state.pointerLocked);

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
        postureText = state.hidingType === 'wardrobe' ? '躲藏中·衣柜' : '躲藏中·隐蔽处';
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
    }

    // Update Death Screen stats
    if (state.phase === 'dead') {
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
      const timeStr = formatDuration(state.elapsedSeconds);
      const spottedStr = `${state.timesSpotted} 次`;
      const locksStr = `${locksCleared} / 3`;
      if (this.winTimeVal.textContent !== timeStr) this.winTimeVal.textContent = timeStr;
      if (this.winSpottedVal.textContent !== spottedStr) {
        this.winSpottedVal.textContent = spottedStr;
      }
      if (this.winLocksVal.textContent !== locksStr) this.winLocksVal.textContent = locksStr;
    }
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
    this.abortController.abort();
    if (this.toastTimer !== null) {
      window.clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
    if (this.jumpScareTimer !== null) {
      window.clearTimeout(this.jumpScareTimer);
      this.jumpScareTimer = null;
    }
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
    this.hudLayer.classList.toggle('is-visible', phase === 'playing' || phase === 'paused');
    this.hudLayer.classList.toggle('is-dimmed', phase === 'paused');
    this.pauseScreen.classList.toggle('is-visible', phase === 'paused');
    this.deathScreen.classList.toggle('is-visible', phase === 'dead');
    this.winScreen.classList.toggle('is-visible', phase === 'escaped');

    if (phase !== 'dying' && !this.manualJumpScareActive) {
      this.jumpScareOverlay.classList.remove('is-active');
    }
  }

  private bindEvents(): void {
    const { signal } = this.abortController;

    const btnStart = this.mustQuery<HTMLButtonElement>('#btn-start');
    const btnResume = this.mustQuery<HTMLButtonElement>('#btn-resume');
    const btnRestartPause = this.mustQuery<HTMLButtonElement>('#btn-restart-pause');
    const btnRestartDeath = this.mustQuery<HTMLButtonElement>('#btn-restart-death');
    const btnRestartWin = this.mustQuery<HTMLButtonElement>('#btn-restart-win');

    btnStart.addEventListener(
      'click',
      () => {
        btnStart.blur();
        this.callbacks.onStartGame();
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
    bindRestart(btnRestartWin);

    this.muteButton.addEventListener(
      'click',
      () => {
        this.muteButton.blur();
        this.callbacks.onToggleMute();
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
        this.sensitivityValue.textContent = `${value.toFixed(2)}×`;
        this.callbacks.onSensitivityChange(value);
      },
      { signal },
    );

    for (let i = 0; i < 3; i++) {
      const slotIndex = i as 0 | 1 | 2;
      const btn = this.slots[slotIndex].button;
      btn.addEventListener(
        'click',
        (ev) => {
          ev.stopPropagation();
          btn.blur();
          this.callbacks.onSelectSlot(slotIndex);
        },
        { signal },
      );
    }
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
        <div class="hm-status-panel">
          <div class="hm-location-row">
            <span class="hm-floor-badge" data-hm="floor-badge">1F</span>
            <span class="hm-room-label" data-hm="room-label">大门前厅</span>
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

      <!-- Title / Start Screen -->
      <section class="hm-overlay hm-screen-menu" aria-label="开始界面">
        <div class="hm-menu-card">
          <div class="hm-menu-eyebrow">三层废弃古宅 · 潜行生存逃脱</div>
          <h1 class="hm-title">空宅逃生</h1>
          <div class="hm-subtitle">HOLLOW MANOR</div>
          <p class="hm-intro">
            楼上的木地板正在吱呀作响——在提刀的追猎者循声而来之前，破解一楼大门的三重封锁并逃出生天。
          </p>

          <div class="hm-briefing-grid">
            <div class="hm-briefing-box">
              <h2 class="hm-briefing-heading">逃生三锁</h2>
              <ol class="hm-objective-list">
                <li><strong>3F 配电箱升铁闸</strong><span>搜寻保险丝合闸通电，升起一楼防盗铁闸</span></li>
                <li><strong>3F 断线钳剪铁链</strong><span>在阁楼寻获断线钳，剪断大门上的铁链挂锁</span></li>
                <li><strong>1F 撬棍开 2F 木箱取钥匙</strong><span>撬开二楼书房封死木箱，取大门钥匙开锁</span></li>
              </ol>
            </div>
            <div class="hm-briefing-box">
              <h2 class="hm-briefing-heading">生存操作</h2>
              <div class="hm-controls-list">
                <div class="hm-ctrl-row"><kbd>W A S D</kbd><span>移动脚步</span></div>
                <div class="hm-ctrl-row"><kbd>Shift</kbd><span>奔跑（耗体力且发声）</span></div>
                <div class="hm-ctrl-row"><kbd>C / Ctrl</kbd><span>蹲下潜行（静音）</span></div>
                <div class="hm-ctrl-row"><kbd>F</kbd><span>开关手电筒</span></div>
                <div class="hm-ctrl-row"><kbd>E</kbd><span>交互 / 进出衣柜躲藏</span></div>
                <div class="hm-ctrl-row"><kbd>1 - 3</kbd><span>切换随身物品</span></div>
                <div class="hm-ctrl-row"><kbd>G</kbd><span>丢弃物品制造声响引怪</span></div>
                <div class="hm-ctrl-row"><kbd>Esc</kbd><span>暂停与设置</span></div>
              </div>
            </div>
          </div>

          <div class="hm-menu-actions">
            <button id="btn-start" type="button" class="hm-btn hm-btn-primary">进入古宅</button>
          </div>
        </div>
      </section>

      <!-- Pause Overlay -->
      <section class="hm-overlay hm-screen-pause" aria-label="暂停菜单">
        <div class="hm-modal-card hm-pause-card">
          <h2 class="hm-modal-title">已暂停</h2>
          <p class="hm-modal-sub">屏住呼吸，黑暗中的脚步尚未远去。</p>

          <div class="hm-setting-group">
            <div class="hm-setting-row">
              <label for="slider-sensitivity">鼠标灵敏度</label>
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

          <div class="hm-setting-group">
            <button id="btn-mute" type="button" class="hm-btn hm-btn-ghost" aria-pressed="false">
              音效：已开启（点击静音）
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
          <h2 class="hm-dead-title">你死在了空宅之中</h2>
          <p class="hm-dead-cause">追猎者的利刃终结了你的逃亡</p>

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
          </div>
        </div>
      </section>

      <!-- Escape Victory Screen -->
      <section class="hm-overlay hm-screen-escaped" aria-label="逃脱成功">
        <div class="hm-modal-card hm-win-card">
          <div class="hm-win-eyebrow">月色破雾 · 生还归来</div>
          <h2 class="hm-win-title">成功逃离空宅！</h2>
          <p class="hm-win-desc">你推开沉重的古宅大门，冰冷的夜风迎面拂来，阴影彻底被甩在身后。</p>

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
          </div>
        </div>
      </section>
    `;
  }
}
