import * as THREE from 'three';

/**
 * Bakes a lightweight procedural cold-pale gothic PBR environment map via PMREMGenerator
 * (Granny-inspired overcast moonlit slate & pale fluorescent reflections so metallic/glossy
 * surfaces keep crisp readability with zero real-time shadow maps).
 */
export function createManorEnvironmentMap(renderer: THREE.WebGLRenderer): THREE.Texture {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileCubemapShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x141d26);

  const unitPlane = new THREE.PlaneGeometry(1, 1);
  const tempMaterials: THREE.Material[] = [];

  const makeCardMat = (hex: number, radiance = 1.0): THREE.MeshBasicMaterial => {
    const color = new THREE.Color(hex).multiplyScalar(radiance);
    const mat = new THREE.MeshBasicMaterial({
      color,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    tempMaterials.push(mat);
    return mat;
  };

  const addOrientedCard = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    hex: number,
    radiance: number,
    rotX?: number,
    rotY?: number,
  ): void => {
    const mesh = new THREE.Mesh(unitPlane, makeCardMat(hex, radiance));
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, 1);
    if (rotX !== undefined || rotY !== undefined) {
      mesh.rotation.set(rotX ?? 0, rotY ?? 0, 0);
    } else {
      mesh.lookAt(0, 0, 0);
    }
    envScene.add(mesh);
  };

  // Cold slate floor, pale misty ceiling, and damp desaturated manor walls
  addOrientedCard(0, -3.2, 0, 14, 14, 0x161d24, 1.0, -Math.PI * 0.5, 0);
  addOrientedCard(0, 4.4, 0, 14, 14, 0x1d2936, 1.1, Math.PI * 0.5, 0);
  addOrientedCard(0, 0.6, -6.6, 14, 8, 0x18212b, 1.0, 0, 0);
  addOrientedCard(0, 0.6, 6.6, 14, 8, 0x151d26, 1.0, 0, Math.PI);
  addOrientedCard(-6.6, 0.6, 0, 14, 8, 0x18232e, 1.0, 0, Math.PI * 0.5);
  addOrientedCard(6.6, 0.6, 0, 14, 8, 0x16202a, 1.0, 0, -Math.PI * 0.5);

  // Subtle cool floor bounce so undersides of iron/brass keys and tools stay crisp
  addOrientedCard(0, -3.05, 0.4, 5.8, 5.8, 0x263340, 0.95, -Math.PI * 0.5, 0);

  // Cold-white overcast ceiling & pale ghostly light bounce cards
  addOrientedCard(0, 4.15, -0.5, 3.0, 3.0, 0xd8e8f5, 3.4, Math.PI * 0.5, 0);
  addOrientedCard(4.0, 2.5, 2.2, 1.6, 1.8, 0xc2d8ec, 2.3);
  addOrientedCard(-4.1, 1.9, -2.4, 1.5, 1.6, 0xaec8e0, 2.0);

  // Icy moonlit window reflection panels for sharp specular rim highlights
  addOrientedCard(-6.25, 1.6, 1.8, 2.6, 3.6, 0x9ec0de, 2.8);
  addOrientedCard(5.9, 1.7, -3.1, 2.2, 3.0, 0x8fb2d4, 2.2);
  addOrientedCard(0.3, 2.3, -6.25, 3.6, 2.0, 0xb8d4ec, 2.0);

  const envTarget = pmrem.fromScene(envScene, 0.04);
  const envTexture = envTarget.texture;

  envScene.clear();
  unitPlane.dispose();
  for (const mat of tempMaterials) {
    mat.dispose();
  }
  pmrem.dispose();

  let targetDisposed = false;
  const onTextureDispose = (): void => {
    if (targetDisposed) return;
    targetDisposed = true;
    envTexture.removeEventListener('dispose', onTextureDispose);
    envTarget.dispose();
  };
  envTexture.addEventListener('dispose', onTextureDispose);

  return envTexture;
}
