import { clamp } from '../core/math.ts';

/**
 * Converts desktop keyboard shortcut hints (e.g. "[E]", "按 E", "按 G", "[V]", "[B]")
 * into natural touch-screen phrasing whenever touch mode is active.
 */
export function adaptCopyForTouch(text: string): string {
  if (!text) return text;
  let out = text;

  // Replace full composite hints first
  out = out.replace(/（也可按\s*C\s*蹲伏）/g, '');
  out = out.replace(/（按\s*V\s*开麦，按\s*B\s*切\s*3D\/对讲）/g, '（右上角可开麦或切换 3D/对讲）');
  out = out.replace(/（按\s*V\s*静音，按\s*B\s*切\s*3D近距\/对讲）/g, '（右上角可静音或切换 3D/对讲）');
  out = out.replace(
    /左键\/空格挥刀，\[E\]\s*搜查衣柜床底，\[R\]\s*猎手直觉/g,
    '右下角可点击斩击、交互搜查衣柜床底或触发直觉',
  );

  // Replace leading "[E] " action prefix on crosshair interact prompts
  out = out.replace(/^\[E\]\s*/g, '点击 ');

  // Replace inline keyboard instructions
  out = out.replace(/再次按\s*\[?E\]?\s*/g, '再次点击交互');
  out = out.replace(/请先按\s*\[?E\]?\s*/g, '请先点击交互');
  out = out.replace(/靠近按\s*\[?E\]?\s*/g, '靠近点击交互');
  out = out.replace(/按\s*\[?E\]?\s*立即救援/g, '点击交互立即救援');
  out = out.replace(/按\s*\[?E\]?\s*/g, '点击交互');
  out = out.replace(/按\s*\[?G\]?\s*丢弃/g, '点击丢弃');
  out = out.replace(/按\s*\[?G\]?\s*/g, '点击丢弃');
  out = out.replace(/按\s*\[?R\]?\s*/g, '点击直觉');
  out = out.replace(/按\s*\[?C\]?\s*/g, '点击蹲伏');
  out = out.replace(/按\s*\[?F\]?\s*/g, '点击手电');
  out = out.replace(/\[左键\/空格\]\s*/g, '点击 ');
  out = out.replace(/左键\/空格/g, '右下角按钮');

  // Strip any remaining standalone shortcut brackets like "[C] ", "[V] ", "[B] ", "[Q] ", "[R] ", "[F] "
  out = out.replace(/\[[CEFGVRQB]\]\s*/g, '');

  return out.trim();
}

/**
 * Computes touch look yaw/pitch radians from screen swipe delta (px).
 * - Base gain is tuned ~1.9x more responsive than legacy desktop-like drag so a single
 *   comfortable thumb sweep turns cleanly without fighting the screen edge.
 * - When `autoAccel` is enabled, slow finger drags stay precise (1.0x) for aiming at
 *   small keys/drawers, while fast emergency flicks ramp smoothly up to ~1.75x and
 *   auto-compensate for narrower mobile viewports.
 */
export function computeTouchLookDelta(
  dx: number,
  dy: number,
  viewportWidth: number,
  sensitivity: number,
  autoAccel: boolean,
): { deltaYaw: number; deltaPitch: number } {
  const safeSens = clamp(Number.isFinite(sensitivity) ? sensitivity : 1.0, 0.3, 3.0);
  const clampedDx = clamp(dx, -95, 95);
  const clampedDy = clamp(dy, -95, 95);

  let accel = 1.0;
  let viewportComp = 1.0;

  if (autoAccel) {
    const speedPx = Math.hypot(clampedDx, clampedDy);
    // Smooth curve: 0..8px -> 1.0x precision; 8..42px -> ramps up to 1.75x quick-turn
    const t = clamp((speedPx - 8) / 34, 0, 1);
    const smooth = t * t * (3 - 2 * t);
    accel = 1.0 + smooth * 0.75;

    // Slightly boost narrow phones so a thumb span covers the same camera angle across devices
    const safeWidth = Math.max(320, viewportWidth || 844);
    viewportComp = clamp(520 / safeWidth, 0.92, 1.32);
  }

  const gain = safeSens * accel * viewportComp;
  return {
    deltaYaw: -clampedDx * 0.0098 * gain,
    deltaPitch: -clampedDy * 0.0076 * gain,
  };
}

/**
 * Converts screen-space pointer deltas/offsets (clientX, clientY) into landscape stage-local
 * axes when `#game-root` is CSS-rotated +90deg clockwise (forced landscape inside portrait
 * webviews such as WeChat X5/WKWebView).
 */
export function mapTouchToStageAxes(
  dx: number,
  dy: number,
  forcedLandscape: boolean,
): { x: number; y: number } {
  if (!forcedLandscape) {
    return { x: dx, y: dy };
  }
  return { x: dy === 0 ? 0 : dy, y: dx === 0 ? 0 : -dx };
}
