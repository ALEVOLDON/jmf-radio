import * as THREE from 'three';

const textureCache = new Map();

function seededNoise(x, y, seed = 1337) {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function configureRepeat(tex, rx, ry) {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Procedural epoxy nightclub floor PBR maps:
 * glossy reflective areas mixed with subtle scuffed matte zones and expansion seams.
 */
export function getEpoxyFloorTextures() {
  if (textureCache.has('floor')) return textureCache.get('floor');

  const size = 512;
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  // Base glossy dark value (~0.18 roughness)
  rCtx.fillStyle = 'rgb(46, 46, 46)';
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = 'rgb(128, 128, 128)';
  bCtx.fillRect(0, 0, size, size);

  // Soft mottled wear / matte scuff patches for realistic reflection breakup
  for (let i = 0; i < 220; i++) {
    const x = seededNoise(i, 1, 11) * size;
    const y = seededNoise(i, 2, 11) * size;
    const rad = 18 + seededNoise(i, 3, 11) * 68;
    const val = Math.floor(30 + seededNoise(i, 4, 11) * 95);
    const grad = rCtx.createRadialGradient(x, y, 0, x, y, rad);
    grad.addColorStop(0, `rgba(${val}, ${val}, ${val}, 0.28)`);
    grad.addColorStop(1, `rgba(${val}, ${val}, ${val}, 0)`);
    rCtx.fillStyle = grad;
    rCtx.beginPath();
    rCtx.arc(x, y, rad, 0, Math.PI * 2);
    rCtx.fill();

    // Matching subtle surface micro-bump
    const bVal = Math.floor(110 + seededNoise(i, 5, 11) * 36);
    const bGrad = bCtx.createRadialGradient(x, y, 0, x, y, rad);
    bGrad.addColorStop(0, `rgba(${bVal}, ${bVal}, ${bVal}, 0.16)`);
    bGrad.addColorStop(1, `rgba(${bVal}, ${bVal}, ${bVal}, 0)`);
    bCtx.fillStyle = bGrad;
    bCtx.beginPath();
    bCtx.arc(x, y, rad, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Fine scuff scratches
  rCtx.lineWidth = 1;
  for (let i = 0; i < 160; i++) {
    const x = seededNoise(i, 1, 29) * size;
    const y = seededNoise(i, 2, 29) * size;
    const len = 10 + seededNoise(i, 3, 29) * 35;
    const ang = seededNoise(i, 4, 29) * Math.PI * 2;
    rCtx.strokeStyle = `rgba(145, 145, 145, ${0.08 + seededNoise(i, 5, 29) * 0.14})`;
    rCtx.beginPath();
    rCtx.moveTo(x, y);
    rCtx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    rCtx.stroke();
  }

  // Subtle architectural concrete slab expansion seams
  rCtx.strokeStyle = 'rgba(195, 195, 195, 0.55)';
  rCtx.lineWidth = 2;
  bCtx.strokeStyle = 'rgba(40, 40, 40, 0.75)';
  bCtx.lineWidth = 2;
  const step = size / 2;
  for (let p = 0; p <= size; p += step) {
    rCtx.beginPath(); rCtx.moveTo(p, 0); rCtx.lineTo(p, size); rCtx.stroke();
    rCtx.beginPath(); rCtx.moveTo(0, p); rCtx.lineTo(size, p); rCtx.stroke();
    bCtx.beginPath(); bCtx.moveTo(p, 0); bCtx.lineTo(p, size); bCtx.stroke();
    bCtx.beginPath(); bCtx.moveTo(0, p); bCtx.lineTo(size, p); bCtx.stroke();
  }

  const textures = {
    roughnessMap: configureRepeat(new THREE.CanvasTexture(roughCanvas), 6, 6),
    bumpMap: configureRepeat(new THREE.CanvasTexture(bumpCanvas), 6, 6)
  };
  textureCache.set('floor', textures);
  return textures;
}

/**
 * Procedural architectural raw concrete PBR maps for walls, ceiling, and structural pillars.
 */
export function getConcreteWallTextures() {
  if (textureCache.has('concrete')) return textureCache.get('concrete');

  const size = 512;
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  // Matte-satin architectural concrete (~0.72 roughness)
  rCtx.fillStyle = 'rgb(184, 184, 184)';
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = 'rgb(128, 128, 128)';
  bCtx.fillRect(0, 0, size, size);

  // Broad trowel/concrete tonal patches
  for (let i = 0; i < 180; i++) {
    const x = seededNoise(i, 1, 53) * size;
    const y = seededNoise(i, 2, 53) * size;
    const rad = 24 + seededNoise(i, 3, 53) * 80;
    const rVal = Math.floor(145 + seededNoise(i, 4, 53) * 75);
    const rg = rCtx.createRadialGradient(x, y, 0, x, y, rad);
    rg.addColorStop(0, `rgba(${rVal}, ${rVal}, ${rVal}, 0.22)`);
    rg.addColorStop(1, `rgba(${rVal}, ${rVal}, ${rVal}, 0)`);
    rCtx.fillStyle = rg;
    rCtx.beginPath();
    rCtx.arc(x, y, rad, 0, Math.PI * 2);
    rCtx.fill();

    const bVal = Math.floor(96 + seededNoise(i, 5, 53) * 64);
    const bg = bCtx.createRadialGradient(x, y, 0, x, y, rad);
    bg.addColorStop(0, `rgba(${bVal}, ${bVal}, ${bVal}, 0.22)`);
    bg.addColorStop(1, `rgba(${bVal}, ${bVal}, ${bVal}, 0)`);
    bCtx.fillStyle = bg;
    bCtx.beginPath();
    bCtx.arc(x, y, rad, 0, Math.PI * 2);
    bCtx.fill();
  }

  // Board-formed panel seams & tie holes
  const panelH = size / 2;
  const panelW = size / 2;
  bCtx.strokeStyle = 'rgba(55, 55, 55, 0.55)';
  bCtx.lineWidth = 2;
  rCtx.strokeStyle = 'rgba(220, 220, 220, 0.45)';
  rCtx.lineWidth = 2;
  for (let p = 0; p <= size; p += panelH) {
    bCtx.beginPath(); bCtx.moveTo(0, p); bCtx.lineTo(size, p); bCtx.stroke();
    rCtx.beginPath(); rCtx.moveTo(0, p); rCtx.lineTo(size, p); rCtx.stroke();
  }
  for (let p = 0; p <= size; p += panelW) {
    bCtx.beginPath(); bCtx.moveTo(p, 0); bCtx.lineTo(p, size); bCtx.stroke();
    rCtx.beginPath(); rCtx.moveTo(p, 0); rCtx.lineTo(p, size); rCtx.stroke();
  }

  // Formwork pinhole dots
  for (let i = 0; i < 600; i++) {
    const px = seededNoise(i, 1, 97) * size;
    const py = seededNoise(i, 2, 97) * size;
    const pr = 0.8 + seededNoise(i, 3, 97) * 1.4;
    bCtx.fillStyle = 'rgba(40, 40, 40, 0.28)';
    bCtx.fillRect(px, py, pr, pr);
  }

  const textures = {
    roughnessMap: configureRepeat(new THREE.CanvasTexture(roughCanvas), 4, 2),
    bumpMap: configureRepeat(new THREE.CanvasTexture(bumpCanvas), 4, 2)
  };
  textureCache.set('concrete', textures);
  return textures;
}

/**
 * Soft radial glowing sprite texture for atmospheric dust / haze particles.
 */
export function getSoftParticleTexture() {
  if (textureCache.has('particle')) return textureCache.get('particle');

  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.25, 'rgba(255, 255, 255, 0.65)');
  grad.addColorStop(0.6, 'rgba(255, 255, 255, 0.14)');
  grad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  textureCache.set('particle', tex);
  return tex;
}
