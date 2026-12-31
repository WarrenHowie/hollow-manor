import { ITEM_METADATA } from '../../core/constants.ts';
import { formatFloorLabel } from '../../core/math.ts';
import type { FloorNumber, InteractTarget, ItemId } from '../../core/types.ts';

export function detectInitialTouchMode(): boolean {
  if (typeof window === 'undefined') return false;
  const mobileUa =
    typeof navigator !== 'undefined' &&
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
  if (mobileUa) return true;
  const fineHover =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fineHover) return false;
  const coarse =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(pointer: coarse)').matches;
  const maxPoints =
    typeof navigator !== 'undefined' && typeof navigator.maxTouchPoints === 'number'
      ? navigator.maxTouchPoints
      : 0;
  return coarse || maxPoints > 0;
}

export function getTouchInteractLabel(target: InteractTarget | null): string {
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
    case 'secret_door':
      return '暗门';
    case 'boarded':
      return '破木板';
    case 'chute':
      return '滑道';
    case 'steam_valve':
      return '关阀';
    case 'sewer_gate':
      return '开栅';
    case 'sewer_exit':
      return target.label.includes('钻出') ? '逃生' : '破网';
    case 'well':
      return '摇井';
    case 'safe':
      return '开箱';
    case 'plank_bridge':
      return '搭桥';
    case 'display_case':
      return '砸柜';
    case 'courtyard_exit':
      return target.label.includes('推开') ? '逃生' : '破障';
    case 'crawl_tunnel':
      return '蹲钻';
    case 'exit':
      if (target.label.includes('逃生') || target.label.includes('推开')) {
        return '逃生';
      }
      return '解锁';
  }
}

export function formatDuration(seconds: number): string {
  const safe = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function itemColorHex(itemId: ItemId): string {
  return `#${ITEM_METADATA[itemId].color.toString(16).padStart(6, '0')}`;
}

export function stripFloorPrefix(roomName: string, floor: FloorNumber): string {
  const prefix = `${formatFloorLabel(floor)} `;
  if (roomName.startsWith(prefix)) {
    return roomName.slice(prefix.length).trim();
  }
  return roomName;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
