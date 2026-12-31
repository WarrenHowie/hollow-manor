import type { ItemId } from '../../core/types.ts';

export const ITEM_SVG_ICONS: Record<ItemId, string> = {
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
  hammer: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M7 25L18.5 13.5" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>
    <rect x="15" y="7" width="11" height="6" rx="1.2" transform="rotate(45 15 7)" fill="currentColor"/>
  </svg>`,
  winch_handle: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <circle cx="9.5" cy="21" r="4" stroke="currentColor" stroke-width="2.2"/>
    <path d="M12.5 18L22 9.5L25 12.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  wooden_plank: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="4" y="11" width="24" height="10" rx="1.5" stroke="currentColor" stroke-width="2.1" fill="currentColor" fill-opacity="0.18"/>
    <path d="M9 11V21M23 11V21M5 16H27" stroke="currentColor" stroke-width="1.4" opacity="0.75"/>
  </svg>`,
  safe_key: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="6" y="11" width="9" height="10" rx="2.5" stroke="currentColor" stroke-width="2.1"/>
    <path d="M15 16H27M21 16V21M24.8 16V19.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
  </svg>`,
  courtyard_key: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <circle cx="10.5" cy="16" r="5" stroke="currentColor" stroke-width="2.1"/>
    <path d="M10.5 11V21M5.5 16H15.5M15.5 16H27.5M22 16V21.5M26 16V20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>`,
  alarm_clock: `<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <circle cx="16" cy="17.5" r="8" stroke="currentColor" stroke-width="2.1"/>
    <path d="M16 13.5V17.5L19 19.5M8 9.5L11.5 7M24 9.5L20.5 7M10 24.5L8 27M22 24.5L24 27" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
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

export const TOUCH_BTN_ICONS = {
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

export const MENU_SVG_ICONS = {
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
