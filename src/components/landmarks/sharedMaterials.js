import * as THREE from 'three';
import { getToonGradientTexture } from '../../utils/paintedTextures';

function createSkullBoneTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Warm off-white to tan gradient wash (#d9c8a0 -> #b8a278)
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#d9c8a0');
  grad.addColorStop(0.55, '#cbb68c');
  grad.addColorStop(1, '#b8a278');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Subtle weathered mottling
  let seed = 3107;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(130, 104, 72, 0.12)' : 'rgba(242, 232, 206, 0.14)';
    ctx.beginPath();
    ctx.arc(rand() * size, rand() * size, 3 + rand() * 8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dark brown cracks (#4a3a28)
  ctx.strokeStyle = '#4a3a28';
  ctx.lineWidth = 1.6;
  ctx.lineCap = 'round';
  const cracks = [
    [[22, 18], [30, 32], [26, 46], [35, 58]],
    [[30, 32], [42, 37]],
    [[88, 14], [82, 29], [90, 44], [84, 56]],
    [[54, 12], [58, 25], [53, 35]],
    [[14, 76], [28, 84], [36, 98]],
    [[96, 72], [85, 86], [91, 102]],
  ];
  cracks.forEach((pts) => {
    ctx.beginPath();
    pts.forEach(([x, y], idx) => {
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createWoodGrainTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#6b4423';
  ctx.fillRect(0, 0, size, size);

  // Plank seams & darker wood grain lines
  ctx.fillStyle = '#472b13';
  for (let y = 0; y < size; y += 24) {
    ctx.fillRect(0, y, size, 2.2);
  }
  ctx.strokeStyle = 'rgba(54, 31, 13, 0.55)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 22; i++) {
    const y = (i * 11 + 5) % size;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(size * 0.35, y + 3, size * 0.65, y - 3, size, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

let cachedMaterials = null;

/**
 * Shared reusable material set across Skull Rock (5), Cave of Whirlpool (7),
 * and Treasure Cove (8) to minimize shader programs and draw overhead.
 */
export function getLandmarkMaterials() {
  if (cachedMaterials) return cachedMaterials;

  const toonGradient = getToonGradientTexture();
  const boneTex = createSkullBoneTexture();
  const woodTex = createWoodGrainTexture();

  cachedMaterials = {
    bone: new THREE.MeshToonMaterial({
      color: '#ffffff',
      map: boneTex,
      gradientMap: toonGradient,
    }),
    boneCrack: new THREE.MeshBasicMaterial({
      color: '#4a3a28',
    }),
    teeth: new THREE.MeshToonMaterial({
      color: '#e8dcc0',
      gradientMap: toonGradient,
    }),
    eyeSocket: new THREE.MeshBasicMaterial({
      color: '#1a1410',
    }),
    caveInterior: new THREE.MeshBasicMaterial({
      color: '#0b0805',
      side: THREE.DoubleSide,
    }),
    pillarRock: new THREE.MeshToonMaterial({
      color: '#4a3a2c',
      gradientMap: toonGradient,
      flatShading: true,
    }),
    cliffRock: new THREE.MeshToonMaterial({
      color: '#6b5d4a',
      gradientMap: toonGradient,
      flatShading: true,
    }),
    cliffHighlight: new THREE.MeshToonMaterial({
      color: '#8a7a62',
      gradientMap: toonGradient,
      flatShading: true,
    }),
    wood: new THREE.MeshToonMaterial({
      color: '#ffffff',
      map: woodTex,
      gradientMap: toonGradient,
    }),
    iron: new THREE.MeshToonMaterial({
      color: '#3a3a3a',
      gradientMap: toonGradient,
      flatShading: true,
    }),
    dullGold: new THREE.MeshPhongMaterial({
      color: '#b8862b',
      specular: '#f7dfa0',
      shininess: 22,
      flatShading: true,
    }),
    coinGold: new THREE.MeshPhongMaterial({
      color: '#ffffff', // Multiplied with per-instance #d4a017..#f2c94c colors
      specular: '#fff1b5',
      shininess: 32,
      flatShading: true,
    }),
    redX: new THREE.MeshToonMaterial({
      color: '#9b1b1b',
      gradientMap: toonGradient,
    }),
    palmTrunk: new THREE.MeshToonMaterial({
      color: '#6e4a2b',
      gradientMap: toonGradient,
    }),
    palmLeaf: new THREE.MeshToonMaterial({
      color: '#376e3f',
      gradientMap: toonGradient,
      flatShading: true,
    }),
    inkOutline: new THREE.MeshBasicMaterial({
      color: '#3b2a1a',
      side: THREE.BackSide,
    }),
  };

  return cachedMaterials;
}
