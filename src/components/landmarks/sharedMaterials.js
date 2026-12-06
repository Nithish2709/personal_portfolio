import * as THREE from 'three';
import { getToonGradientTexture } from '../../utils/paintedTextures';

function createSkullBoneTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  // Aged ivory to tan gradient (#d8c9a0 -> #a88e62)
  const grad = ctx.createLinearGradient(0, 0, 0, size);
  grad.addColorStop(0, '#d8c9a0');
  grad.addColorStop(0.55, '#c2ae82');
  grad.addColorStop(1, '#a88e62');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  // Dirty weathered patches at temples and jaw sides
  ctx.fillStyle = 'rgba(72, 54, 34, 0.34)';
  ctx.beginPath();
  ctx.ellipse(22, 62, 16, 22, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(106, 62, 16, 22, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(64, 47, 29, 0.38)';
  ctx.fillRect(0, 96, size, 32);

  // Subtle bone pitting & stains
  let seed = 3107;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 110; i++) {
    ctx.fillStyle = rand() > 0.45 ? 'rgba(84, 62, 38, 0.16)' : 'rgba(236, 224, 190, 0.14)';
    ctx.beginPath();
    ctx.arc(rand() * size, rand() * size, 2 + rand() * 7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Darker fracture cracks (#3a2a1a)
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 1.9;
  ctx.lineCap = 'round';
  const cracks = [
    [[20, 16], [28, 30], [24, 46], [34, 60]],
    [[28, 30], [42, 36]],
    [[90, 14], [83, 29], [91, 44], [84, 58]],
    [[56, 10], [60, 24], [54, 35]],
    [[14, 78], [28, 86], [37, 102]],
    [[102, 74], [88, 88], [94, 104]],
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
 * and Treasure Cove (8).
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
      flatShading: true,
    }),
    boneGrime: new THREE.MeshToonMaterial({
      color: '#8e754d',
      gradientMap: toonGradient,
      flatShading: true,
    }),
    boneCrack: new THREE.MeshBasicMaterial({
      color: '#3a2a1a',
    }),
    teeth: new THREE.MeshToonMaterial({
      color: '#e6d7a8',
      gradientMap: toonGradient,
      flatShading: true,
    }),
    eyeSocket: new THREE.MeshBasicMaterial({
      color: '#0d0a08',
    }),
    caveInterior: new THREE.MeshBasicMaterial({
      color: '#050403',
      side: THREE.DoubleSide,
    }),
    caveGlow: new THREE.MeshBasicMaterial({
      color: '#2f5d5a',
      transparent: true,
      opacity: 0.42,
    }),
    caveMist: new THREE.MeshBasicMaterial({
      color: '#aeb6b5',
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    }),
    pillarRock: new THREE.MeshToonMaterial({
      color: '#4a3a2c',
      gradientMap: toonGradient,
      flatShading: true,
    }),
    cliffMain: new THREE.MeshToonMaterial({
      color: '#5a4d3c',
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
    cliffMoss: new THREE.MeshToonMaterial({
      color: '#3e6233',
      gradientMap: toonGradient,
      flatShading: true,
    }),
    cliffSand: new THREE.MeshToonMaterial({
      color: '#d8b878',
      gradientMap: toonGradient,
      flatShading: true,
    }),
    caveStream: new THREE.MeshToonMaterial({
      color: '#3b7982',
      gradientMap: toonGradient,
      transparent: true,
      opacity: 0.88,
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
      color: '#ffffff',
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
