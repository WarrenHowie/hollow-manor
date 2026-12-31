export interface StageViewportLayout {
  forcedLandscape: boolean;
  stageW: number;
  stageH: number;
}

/**
 * Computes the logical landscape stage dimensions for desktop, native landscape mobile,
 * and portrait-locked mobile webviews (e.g. WeChat X5/WKWebView) where `#game-root`
 * rotates +90deg to default into full-screen landscape play.
 */
export function computeStageViewport(
  rawWidth: number,
  rawHeight: number,
  isTouchMode: boolean,
): StageViewportLayout {
  const safeW = Math.max(1, Math.round(rawWidth));
  const safeH = Math.max(1, Math.round(rawHeight));
  const forcedLandscape = isTouchMode && safeH > safeW;
  return {
    forcedLandscape,
    stageW: forcedLandscape ? safeH : safeW,
    stageH: forcedLandscape ? safeW : safeH,
  };
}
