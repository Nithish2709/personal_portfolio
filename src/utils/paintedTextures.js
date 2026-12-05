import * as THREE from 'three';

let cachedToonGradient = null;
let cachedPaintedGrain = null;
let cachedInkNoise = null;

/**
 * 4-step cel-shading gradient map for MeshToonMaterial so all terrain, rocks,
 * and props render with a warm, hand-painted illustrated feel.
 */
export function getToonGradientTexture() {
  if (cachedToonGradient) return cachedToonGradient;

  const stops = new Uint8Array([
    132, 132, 132, 255,
    178, 178, 178, 255,
    222, 222, 222, 255,
    255, 255, 255, 255,
  ]);
  const tex = new THREE.DataTexture(stops, 4, 1, THREE.RGBAFormat);
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;

  cachedToonGradient = tex;
  return tex;
}

/**
 * Subtle tileable warm brush-grain & stipple texture multiplied onto terrain
 * and landmark materials to break up flat digital surfaces.
 */
export function getPaintedGrainTexture() {
  if (cachedPaintedGrain) return cachedPaintedGrain;

  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f5efe2';
  ctx.fillRect(0, 0, size, size);

  // Deterministic pseudo-random helper for repeatable painterly strokes
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Soft watercolor washes
  for (let i = 0; i < 240; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 8 + rand() * 24;
    const shade = 218 + Math.floor(rand() * 34);
    ctx.fillStyle = `rgba(${shade}, ${shade - 8}, ${shade - 22}, 0.16)`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine ink-style paper hatching and grain
  for (let i = 0; i < 420; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 4 + rand() * 14;
    const angle = (rand() - 0.5) * 0.6;
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(92, 66, 38, 0.08)' : 'rgba(255, 249, 232, 0.14)';
    ctx.lineWidth = 0.8 + rand() * 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;

  cachedPaintedGrain = tex;
  return tex;
}

/**
 * Darker mottled rock & bark texture for cliffs, Skull Rock, and ship timbers.
 */
export function getInkNoiseTexture() {
  if (cachedInkNoise) return cachedInkNoise;

  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#efe5d0';
  ctx.fillRect(0, 0, size, size);

  let seed = 9187;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 220; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 6 + rand() * 18;
    const h = 1.5 + rand() * 3;
    ctx.fillStyle = rand() > 0.45 ? 'rgba(59, 42, 26, 0.11)' : 'rgba(255, 250, 238, 0.16)';
    ctx.fillRect(x, y, w, h);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;

  cachedInkNoise = tex;
  return tex;
}
