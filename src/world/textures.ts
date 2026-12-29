import * as THREE from 'three';

export interface ManorTextureSet {
  woodFloor: THREE.CanvasTexture;
  wallpaper: THREE.CanvasTexture;
  plasterCeiling: THREE.CanvasTexture;
  rustedIron: THREE.CanvasTexture;
  darkOak: THREE.CanvasTexture;
  bathroomTile: THREE.CanvasTexture;
  atticPlanks: THREE.CanvasTexture;
  crateWood: THREE.CanvasTexture;
  carpet: THREE.CanvasTexture;
  dispose(): void;
}

export interface ManorMaterialSet {
  woodFloor: THREE.MeshStandardMaterial;
  atticFloor: THREE.MeshStandardMaterial;
  bathroomFloor: THREE.MeshStandardMaterial;
  wallpaper: THREE.MeshStandardMaterial;
  atticWall: THREE.MeshStandardMaterial;
  bathroomWall: THREE.MeshStandardMaterial;
  plasterCeiling: THREE.MeshStandardMaterial;
  darkOak: THREE.MeshStandardMaterial;
  rustedIron: THREE.MeshStandardMaterial;
  crateWood: THREE.MeshStandardMaterial;
  brass: THREE.MeshStandardMaterial;
  carpet: THREE.MeshStandardMaterial;
  mattress: THREE.MeshStandardMaterial;
  porcelain: THREE.MeshStandardMaterial;
  dispose(): void;
}

/** Deterministic PRNG (Mulberry32) so procedural textures look consistent every run */
function createRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeCanvas(width: number, height: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to obtain 2D canvas context for procedural texture generation');
  }
  return [canvas, ctx];
}

function finalizeTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function addGrimeBlotches(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  rng: () => number,
  count: number,
  colorRgb: string,
  maxAlpha: number
): void {
  for (let i = 0; i < count; i++) {
    const cx = rng() * w;
    const cy = rng() * h;
    const r = 16 + rng() * 68;
    const alpha = (0.25 + rng() * 0.75) * maxAlpha;
    const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    grad.addColorStop(0, `rgba(${colorRgb}, ${alpha.toFixed(3)})`);
    grad.addColorStop(1, `rgba(${colorRgb}, 0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

function createWoodFloorTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = makeCanvas(size, size);
  const rng = createRng(104729);

  ctx.fillStyle = '#3e2c20';
  ctx.fillRect(0, 0, size, size);

  const plankCount = 8;
  const plankH = size / plankCount;

  for (let row = 0; row < plankCount; row++) {
    const y0 = row * plankH;
    const jointX = Math.floor(((row * 163 + 71) % size));
    const segments = [
      { x: 0, w: jointX },
      { x: jointX, w: size - jointX },
    ];

    for (const seg of segments) {
      if (seg.w <= 0) continue;
      const tone = Math.floor(rng() * 20) - 10;
      const r = 78 + tone;
      const g = 55 + Math.floor(tone * 0.75);
      const b = 39 + Math.floor(tone * 0.55);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(seg.x, y0 + 1, seg.w, plankH - 2);

      // Longitudinal wood grain streaks
      for (let s = 0; s < 26; s++) {
        const sy = y0 + 2 + rng() * (plankH - 4);
        const dark = rng() > 0.35;
        ctx.strokeStyle = dark
          ? `rgba(26, 16, 10, ${(0.14 + rng() * 0.22).toFixed(2)})`
          : `rgba(134, 100, 68, ${(0.10 + rng() * 0.16).toFixed(2)})`;
        ctx.lineWidth = 0.8 + rng() * 1.6;
        ctx.beginPath();
        ctx.moveTo(seg.x, sy);
        ctx.bezierCurveTo(
          seg.x + seg.w * 0.33,
          sy + (rng() - 0.5) * 4,
          seg.x + seg.w * 0.66,
          sy + (rng() - 0.5) * 4,
          seg.x + seg.w,
          sy
        );
        ctx.stroke();
      }

      // Occasional knot hole
      if (rng() > 0.62 && seg.w > 48) {
        const kx = seg.x + 20 + rng() * (seg.w - 40);
        const ky = y0 + 12 + rng() * (plankH - 24);
        ctx.fillStyle = 'rgba(22, 14, 9, 0.68)';
        ctx.beginPath();
        ctx.ellipse(kx, ky, 5 + rng() * 5, 2.5 + rng() * 2.5, (rng() - 0.5) * 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Horizontal dark seam between planks
    ctx.fillStyle = '#1c120b';
    ctx.fillRect(0, y0, size, 2.5);

    // Vertical end joint + rusty nail heads
    ctx.fillStyle = '#1a110a';
    ctx.fillRect(jointX - 1, y0, 2.5, plankH);
    for (const ny of [y0 + 11, y0 + plankH - 11]) {
      ctx.fillStyle = '#291f18';
      ctx.beginPath();
      ctx.arc((jointX + 7) % size, ny, 2.2, 0, Math.PI * 2);
      ctx.arc((jointX - 7 + size) % size, ny, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Rotten water & grime stains
  addGrimeBlotches(ctx, size, size, rng, 18, '18, 14, 10', 0.30);
  addGrimeBlotches(ctx, size, size, rng, 8, '48, 52, 32', 0.16);

  return finalizeTexture(canvas);
}

function createWallpaperTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = makeCanvas(size, size);
  const rng = createRng(223007);

  // Decayed damp sage-sepia plaster base
  ctx.fillStyle = '#535346';
  ctx.fillRect(0, 0, size, size);

  // Victorian vertical damask stripes
  const stripeW = 32;
  for (let x = 0; x < size; x += stripeW) {
    ctx.fillStyle = (x / stripeW) % 2 === 0 ? 'rgba(64, 72, 58, 0.78)' : 'rgba(88, 84, 67, 0.72)';
    ctx.fillRect(x, 0, stripeW, size);

    // Subtle faded ornamental diamond motif
    ctx.strokeStyle = 'rgba(42, 45, 34, 0.42)';
    ctx.lineWidth = 1.4;
    for (let y = 16; y < size; y += 64) {
      const cx = x + stripeW * 0.5;
      ctx.beginPath();
      ctx.moveTo(cx, y - 14);
      ctx.lineTo(cx + 8, y);
      ctx.lineTo(cx, y + 14);
      ctx.lineTo(cx - 8, y);
      ctx.closePath();
      ctx.stroke();
    }
  }

  // Peeling strips revealing dark plaster underneath
  for (let i = 0; i < 11; i++) {
    const px = rng() * (size - 40);
    const py = rng() * (size - 90);
    const pw = 14 + rng() * 34;
    const ph = 42 + rng() * 115;

    ctx.fillStyle = '#363029';
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + pw, py + 8);
    ctx.lineTo(px + pw * 0.78, py + ph);
    ctx.lineTo(px + 3, py + ph - 12);
    ctx.closePath();
    ctx.fill();

    // Curled lighter paper lip
    ctx.strokeStyle = 'rgba(154, 144, 124, 0.50)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px + pw, py + 8);
    ctx.lineTo(px + pw * 0.78, py + ph);
    ctx.stroke();
  }

  // Vertical water drip stains
  for (let i = 0; i < 28; i++) {
    const dx = rng() * size;
    const dy = rng() * size * 0.5;
    const dl = 60 + rng() * 190;
    const grad = ctx.createLinearGradient(dx, dy, dx, dy + dl);
    grad.addColorStop(0, 'rgba(26, 23, 18, 0.30)');
    grad.addColorStop(1, 'rgba(26, 23, 18, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(dx, dy, 2 + rng() * 5, dl);
  }

  // Lower wainscot darkening & mildew blotches
  const bottomGrad = ctx.createLinearGradient(0, size * 0.72, 0, size);
  bottomGrad.addColorStop(0, 'rgba(24, 20, 15, 0)');
  bottomGrad.addColorStop(1, 'rgba(24, 20, 15, 0.44)');
  ctx.fillStyle = bottomGrad;
  ctx.fillRect(0, size * 0.72, size, size * 0.28);

  addGrimeBlotches(ctx, size, size, rng, 20, '28, 30, 22', 0.26);

  return finalizeTexture(canvas);
}

function createPlasterCeilingTexture(): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);
  const rng = createRng(339211);

  ctx.fillStyle = '#535049';
  ctx.fillRect(0, 0, size, size);

  // Subtle plaster grain
  for (let i = 0; i < 1600; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const shade = 64 + Math.floor(rng() * 38);
    ctx.fillStyle = `rgba(${shade}, ${shade - 2}, ${shade - 5}, 0.25)`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Damp water-ring stains
  addGrimeBlotches(ctx, size, size, rng, 14, '46, 38, 28', 0.32);
  addGrimeBlotches(ctx, size, size, rng, 8, '24, 25, 22', 0.26);

  // Hairline plaster cracks
  ctx.strokeStyle = 'rgba(24, 21, 18, 0.60)';
  ctx.lineWidth = 1.2;
  for (let c = 0; c < 8; c++) {
    let x = rng() * size;
    let y = rng() * size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < 6; s++) {
      x += (rng() - 0.5) * 38;
      y += (rng() - 0.5) * 38;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  return finalizeTexture(canvas);
}

function createRustedIronTexture(): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);
  const rng = createRng(448813);

  ctx.fillStyle = '#3f4347';
  ctx.fillRect(0, 0, size, size);

  // Horizontal brushed/corrugated metal bands
  for (let y = 0; y < size; y += 16) {
    ctx.fillStyle = 'rgba(18, 21, 24, 0.36)';
    ctx.fillRect(0, y, size, 3);
    ctx.fillStyle = 'rgba(128, 136, 144, 0.22)';
    ctx.fillRect(0, y + 3, size, 2);
  }

  // Oxidized rust patches
  addGrimeBlotches(ctx, size, size, rng, 22, '138, 66, 32', 0.46);
  addGrimeBlotches(ctx, size, size, rng, 16, '92, 44, 24', 0.40);
  addGrimeBlotches(ctx, size, size, rng, 12, '28, 31, 34', 0.30);

  // Scratches
  ctx.strokeStyle = 'rgba(180, 186, 192, 0.28)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 24; i++) {
    const x = rng() * size;
    const y = rng() * size;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rng() - 0.5) * 44, y + (rng() - 0.5) * 14);
    ctx.stroke();
  }

  // Rivets along seams
  for (let x = 16; x < size; x += 48) {
    for (let y = 16; y < size; y += 64) {
      ctx.fillStyle = '#24282c';
      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(168, 118, 82, 0.52)';
      ctx.beginPath();
      ctx.arc(x - 0.8, y - 0.8, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  return finalizeTexture(canvas);
}

function createDarkOakTexture(): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);
  const rng = createRng(559103);

  ctx.fillStyle = '#472d1f';
  ctx.fillRect(0, 0, size, size);

  // Rich vertical antique oak grain
  for (let i = 0; i < 120; i++) {
    const x = rng() * size;
    ctx.strokeStyle =
      rng() > 0.3
        ? `rgba(30, 18, 11, ${(0.18 + rng() * 0.24).toFixed(2)})`
        : `rgba(116, 78, 50, ${(0.12 + rng() * 0.18).toFixed(2)})`;
    ctx.lineWidth = 1 + rng() * 2.2;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.bezierCurveTo(
      x + (rng() - 0.5) * 8,
      size * 0.33,
      x + (rng() - 0.5) * 8,
      size * 0.66,
      x,
      size
    );
    ctx.stroke();
  }

  // Subtle recessed panel trim border
  ctx.strokeStyle = 'rgba(26, 15, 9, 0.50)';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, size - 20, size - 20);
  ctx.strokeStyle = 'rgba(130, 90, 60, 0.28)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(14, 14, size - 28, size - 28);

  addGrimeBlotches(ctx, size, size, rng, 10, '22, 14, 9', 0.24);

  return finalizeTexture(canvas);
}

function createBathroomTileTexture(): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);
  const rng = createRng(662381);

  // Grimy grout background
  ctx.fillStyle = '#242724';
  ctx.fillRect(0, 0, size, size);

  const tiles = 8;
  const step = size / tiles;

  for (let gx = 0; gx < tiles; gx++) {
    for (let gy = 0; gy < tiles; gy++) {
      const tx = gx * step + 1.5;
      const ty = gy * step + 1.5;
      const tw = step - 3;
      const th = step - 3;

      const delta = Math.floor(rng() * 18) - 9;
      const r = 104 + delta;
      const g = 112 + delta;
      const b = 108 + delta;
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(tx, ty, tw, th);

      // Highlight edge
      ctx.strokeStyle = 'rgba(165, 175, 170, 0.18)';
      ctx.lineWidth = 1;
      ctx.strokeRect(tx + 0.5, ty + 0.5, tw - 1, th - 1);

      // Cracked tiles
      if (rng() > 0.78) {
        ctx.strokeStyle = 'rgba(24, 24, 22, 0.72)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(tx + rng() * tw, ty);
        ctx.lineTo(tx + tw * 0.5, ty + th * 0.55);
        ctx.lineTo(tx + rng() * tw, ty + th);
        ctx.stroke();
      }
    }
  }

  // Mildew & rust water drips
  addGrimeBlotches(ctx, size, size, rng, 16, '36, 46, 32', 0.34);
  addGrimeBlotches(ctx, size, size, rng, 10, '88, 52, 26', 0.24);

  return finalizeTexture(canvas);
}

function createAtticPlanksTexture(): THREE.CanvasTexture {
  const size = 512;
  const [canvas, ctx] = makeCanvas(size, size);
  const rng = createRng(771527);

  ctx.fillStyle = '#332921';
  ctx.fillRect(0, 0, size, size);

  const plankCount = 7;
  const plankH = size / plankCount;

  for (let row = 0; row < plankCount; row++) {
    const y0 = row * plankH;
    const tone = Math.floor(rng() * 20) - 10;
    const r = 92 + tone;
    const g = 75 + Math.floor(tone * 0.8);
    const b = 58 + Math.floor(tone * 0.7);
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(0, y0 + 2, size, plankH - 4);

    // Splintery weathered grain
    for (let s = 0; s < 32; s++) {
      const sy = y0 + 3 + rng() * (plankH - 6);
      ctx.strokeStyle =
        rng() > 0.4
          ? `rgba(32, 25, 18, ${(0.18 + rng() * 0.24).toFixed(2)})`
          : `rgba(154, 136, 112, ${(0.14 + rng() * 0.16).toFixed(2)})`;
      ctx.lineWidth = 1 + rng() * 1.8;
      ctx.beginPath();
      ctx.moveTo(0, sy);
      ctx.lineTo(size, sy + (rng() - 0.5) * 4);
      ctx.stroke();
    }

    // Wide dark gap between rough boards
    ctx.fillStyle = '#1d1711';
    ctx.fillRect(0, y0, size, 3.5);
  }

  // Dusty cobwebby patches
  addGrimeBlotches(ctx, size, size, rng, 18, '124, 118, 108', 0.20);
  addGrimeBlotches(ctx, size, size, rng, 14, '24, 20, 15', 0.28);

  return finalizeTexture(canvas);
}

function createCrateWoodTexture(): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);
  const rng = createRng(884209);

  ctx.fillStyle = '#694d31';
  ctx.fillRect(0, 0, size, size);

  const slats = 5;
  const slatH = size / slats;
  for (let i = 0; i < slats; i++) {
    const y0 = i * slatH;
    const delta = Math.floor(rng() * 16) - 8;
    ctx.fillStyle = `rgb(${113 + delta}, ${85 + delta}, ${55 + delta})`;
    ctx.fillRect(0, y0 + 1, size, slatH - 2);
    ctx.fillStyle = '#2c1f13';
    ctx.fillRect(0, y0, size, 2.5);
  }

  // Diagonal shipping crate bracing bars
  ctx.strokeStyle = 'rgba(74, 53, 32, 0.70)';
  ctx.lineWidth = 18;
  ctx.strokeRect(9, 9, size - 18, size - 18);
  ctx.beginPath();
  ctx.moveTo(14, 14);
  ctx.lineTo(size - 14, size - 14);
  ctx.stroke();

  addGrimeBlotches(ctx, size, size, rng, 12, '28, 21, 14', 0.26);

  return finalizeTexture(canvas);
}

function createCarpetTexture(): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);
  const rng = createRng(991231);

  ctx.fillStyle = '#5b2025';
  ctx.fillRect(0, 0, size, size);

  // Ornate faded gold border lines
  ctx.strokeStyle = 'rgba(178, 142, 76, 0.62)';
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 6, size - 28, size - 12);
  ctx.strokeStyle = 'rgba(148, 114, 58, 0.48)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 12, size - 48, size - 24);

  // Woven thread noise
  for (let i = 0; i < 1800; i++) {
    const x = rng() * size;
    const y = rng() * size;
    ctx.fillStyle = rng() > 0.5 ? 'rgba(126, 40, 46, 0.30)' : 'rgba(42, 15, 18, 0.32)';
    ctx.fillRect(x, y, 2, 2);
  }

  addGrimeBlotches(ctx, size, size, rng, 14, '24, 12, 12', 0.32);

  return finalizeTexture(canvas);
}

export function createManorTextures(): ManorTextureSet {
  const woodFloor = createWoodFloorTexture();
  const wallpaper = createWallpaperTexture();
  const plasterCeiling = createPlasterCeilingTexture();
  const rustedIron = createRustedIronTexture();
  const darkOak = createDarkOakTexture();
  const bathroomTile = createBathroomTileTexture();
  const atticPlanks = createAtticPlanksTexture();
  const crateWood = createCrateWoodTexture();
  const carpet = createCarpetTexture();

  const all = [
    woodFloor,
    wallpaper,
    plasterCeiling,
    rustedIron,
    darkOak,
    bathroomTile,
    atticPlanks,
    crateWood,
    carpet,
  ];

  return {
    woodFloor,
    wallpaper,
    plasterCeiling,
    rustedIron,
    darkOak,
    bathroomTile,
    atticPlanks,
    crateWood,
    carpet,
    dispose() {
      for (const tex of all) {
        tex.dispose();
      }
    },
  };
}

export function createManorMaterials(textures: ManorTextureSet): ManorMaterialSet {
  const woodFloor = new THREE.MeshStandardMaterial({
    map: textures.woodFloor,
    roughness: 0.88,
    metalness: 0.05,
  });

  const atticFloor = new THREE.MeshStandardMaterial({
    map: textures.atticPlanks,
    roughness: 0.94,
    metalness: 0.02,
  });

  const bathroomFloor = new THREE.MeshStandardMaterial({
    map: textures.bathroomTile,
    roughness: 0.58,
    metalness: 0.08,
  });

  const wallpaper = new THREE.MeshStandardMaterial({
    map: textures.wallpaper,
    roughness: 0.92,
    metalness: 0.02,
  });

  const atticWall = new THREE.MeshStandardMaterial({
    map: textures.atticPlanks,
    color: new THREE.Color(0xc2b8a8),
    roughness: 0.95,
    metalness: 0.02,
  });

  const bathroomWall = new THREE.MeshStandardMaterial({
    map: textures.bathroomTile,
    color: new THREE.Color(0xd2dad6),
    roughness: 0.52,
    metalness: 0.06,
  });

  const plasterCeiling = new THREE.MeshStandardMaterial({
    map: textures.plasterCeiling,
    roughness: 0.96,
    metalness: 0.0,
  });

  const darkOak = new THREE.MeshStandardMaterial({
    map: textures.darkOak,
    roughness: 0.78,
    metalness: 0.08,
  });

  const rustedIron = new THREE.MeshStandardMaterial({
    map: textures.rustedIron,
    roughness: 0.56,
    metalness: 0.55,
  });

  const crateWood = new THREE.MeshStandardMaterial({
    map: textures.crateWood,
    roughness: 0.9,
    metalness: 0.04,
  });

  const brass = new THREE.MeshStandardMaterial({
    color: 0xc89a42,
    emissive: new THREE.Color(0x3a2a10),
    emissiveIntensity: 0.35,
    roughness: 0.38,
    metalness: 0.72,
  });

  const carpet = new THREE.MeshStandardMaterial({
    map: textures.carpet,
    roughness: 0.96,
    metalness: 0.0,
  });

  const mattress = new THREE.MeshStandardMaterial({
    color: 0x786d5f,
    roughness: 0.94,
    metalness: 0.0,
  });

  const porcelain = new THREE.MeshStandardMaterial({
    color: 0x9aa29c,
    roughness: 0.38,
    metalness: 0.1,
  });

  const all = [
    woodFloor,
    atticFloor,
    bathroomFloor,
    wallpaper,
    atticWall,
    bathroomWall,
    plasterCeiling,
    darkOak,
    rustedIron,
    crateWood,
    brass,
    carpet,
    mattress,
    porcelain,
  ];

  return {
    woodFloor,
    atticFloor,
    bathroomFloor,
    wallpaper,
    atticWall,
    bathroomWall,
    plasterCeiling,
    darkOak,
    rustedIron,
    crateWood,
    brass,
    carpet,
    mattress,
    porcelain,
    dispose() {
      for (const mat of all) {
        mat.dispose();
      }
    },
  };
}
