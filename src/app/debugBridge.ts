import * as THREE from 'three';

export function countActivePointLights(scene: THREE.Scene): number {
  let count = 0;
  scene.traverse((obj) => {
    if ((obj as THREE.PointLight).isPointLight && obj.visible) {
      count += 1;
    }
  });
  return count;
}

export function countShadowCastingLights(scene: THREE.Scene): number {
  let count = 0;
  scene.traverse((obj) => {
    if ((obj as THREE.Light).isLight && (obj as THREE.Light).castShadow) {
      count += 1;
    }
  });
  return count;
}

/**
 * Exposes the automated QA bridge (`window.__HOLLOW_MANOR__`) strictly in dev builds
 * or when explicitly opted in via `?hm_qa=1` so production sessions cannot inspect item spawns
 * or bypass 1v1 headstart timers from the browser console.
 */
export function shouldExposeDebugBridge(): boolean {
  const metaEnv = (import.meta as ImportMeta & { env?: { DEV?: boolean } }).env;
  if (metaEnv?.DEV) return true;
  if (typeof window !== 'undefined') {
    return new URLSearchParams(window.location.search).has('hm_qa');
  }
  return false;
}
