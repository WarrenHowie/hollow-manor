import { clamp } from '../core/math.ts';
import type { GraphicsQuality, StalkerSnapshot } from '../core/types.ts';

export const FREE_MODE_STALKER_SNAPSHOT: StalkerSnapshot = {
  position: { x: 0, y: 100, z: 0 },
  yaw: 0,
  floor: 3,
  state: 'patrol',
  distanceToPlayer: 999,
  hasLineOfSight: false,
  pathLength: 0,
  witnessedHideSpotId: null,
};

export const COOP_BLEEDOUT_SECONDS = 45;
export const COOP_REVIVE_IMMUNE_SECONDS = 3.5;
export const COOP_NET_INTERVAL_MS = 65;

export function detectCoarsePointerDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const mobileUa =
    typeof navigator !== 'undefined' &&
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');
  if (mobileUa) return true;
  const fineHover =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fineHover) return false;
  return (
    (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches) ||
    (typeof navigator !== 'undefined' && navigator.maxTouchPoints > 0)
  );
}

export function getPixelRatioCap(quality: GraphicsQuality, devicePixelRatio = 1): number {
  if (quality === 'low') {
    // High-DPR mobile screens stay crisp at 0.85x while cutting fragment fill-rate by ~28%
    return devicePixelRatio >= 1.5 ? 0.85 : 1.0;
  }
  return quality === 'medium' ? 1.15 : 1.45;
}

export function readStoredNumber(key: string, fallback: number, min: number, max: number): number {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw !== null) {
      const parsed = Number.parseFloat(raw);
      if (Number.isFinite(parsed)) return clamp(parsed, min, max);
    }
  } catch {
    // Ignore storage errors
  }
  return fallback;
}

export function readStoredBool(key: string, fallback: boolean): boolean {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === '1' || raw === 'true') return true;
    if (raw === '0' || raw === 'false') return false;
  } catch {
    // Ignore storage errors
  }
  return fallback;
}

export function readStoredQuality(fallback: GraphicsQuality): GraphicsQuality {
  try {
    const raw = window.localStorage.getItem('hm_graphics_quality');
    if (raw === 'low' || raw === 'medium' || raw === 'high') return raw;
  } catch {
    // Ignore storage errors
  }
  return fallback;
}

export function mapToastTone(
  tone?: 'info' | 'warning' | 'success',
): 'info' | 'warn' | 'success' {
  if (tone === 'warning') return 'warn';
  if (tone === 'success') return 'success';
  return 'info';
}
