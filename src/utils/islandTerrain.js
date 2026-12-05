import * as THREE from 'three';

export const REF_WIDTH = 640;
export const REF_HEIGHT = 330;
export const WORLD_SCALE = 0.03;
export const WORLD_WIDTH = REF_WIDTH * WORLD_SCALE;   // 19.2
export const WORLD_DEPTH = REF_HEIGHT * WORLD_SCALE;  // 9.9

/**
 * Convert reference image pixel coordinates (640x330) into 3D world (x, z).
 */
export function refToWorld(refX, refY) {
  return {
    x: (refX - REF_WIDTH / 2) * WORLD_SCALE,
    z: (refY - REF_HEIGHT / 2) * WORLD_SCALE,
  };
}

/**
 * Convert 3D world (x, z) back into reference image pixel coordinates.
 */
export function worldToRef(x, z) {
  return {
    refX: x / WORLD_SCALE + REF_WIDTH / 2,
    refY: z / WORLD_SCALE + REF_HEIGHT / 2,
  };
}

/**
 * Exact 3D landmark & marker anchor coordinates in 640x330 reference space,
 * aligning every numbered badge onto its matching 3D landmark.
 */
export const MARKER_LANDMARK_REFS = {
  1: { refX: 194, refY: 110, yOffset: 0.42 }, // On Shipwreck Shores wreck/shore
  2: { refX: 368, refY: 46, yOffset: 0.48 },  // On Parrot Point ridge beside palm & parrot
  3: { refX: 402, refY: 124, yOffset: 0.45 }, // On Jungle Pass bridge/ridge
  4: { refX: 336, refY: 158, yOffset: 0.48 }, // Directly on the Hidden Waterfall cascade
  5: { refX: 464, refY: 184, yOffset: 0.56 }, // Beside left-facing Skull Rock on eastern stack
  6: { refX: 210, refY: 232, yOffset: 0.52 }, // On Pirate's Lookout watchtower bluff
  7: { refX: 336, refY: 237, yOffset: 0.36 }, // Cave mouth center, directly south of Waterfall (4)
  8: { refX: 474, refY: 284, yOffset: 0.40 }, // On Treasure Cove beach between chest and X
};

export function getMarkerAnchorRef(marker) {
  const override = MARKER_LANDMARK_REFS[marker.id];
  if (override) return override;
  return { refX: marker.refX, refY: marker.refY, yOffset: 0.38 };
}

// Smooth elliptical Gaussian blob helper
function ellipseBlob(px, py, cx, cy, rx, ry, rotRad = 0) {
  let dx = px - cx;
  let dy = py - cy;
  if (rotRad !== 0) {
    const c = Math.cos(rotRad);
    const s = Math.sin(rotRad);
    const nx = dx * c + dy * s;
    const ny = -dx * s + dy * c;
    dx = nx;
    dy = ny;
  }
  const d2 = (dx * dx) / (rx * rx) + (dy * dy) / (ry * ry);
  return Math.exp(-d2);
}

// Deterministic multi-octave trigonometric noise for irregular coastal & ridge detail
function fbm2D(x, y) {
  const n1 = Math.sin(x * 0.062 + y * 0.044) * Math.cos(y * 0.071 - x * 0.036);
  const n2 = Math.sin(x * 0.145 - y * 0.112 + 1.3) * Math.cos(y * 0.155 + x * 0.088);
  const n3 = Math.sin(x * 0.28 + y * 0.24 + 2.7) * Math.cos(y * 0.26 - x * 0.21);
  return n1 * 0.54 + n2 * 0.31 + n3 * 0.15;
}

// Broader, irregular landmass lobes matching the painted map silhouette
const LAND_LOBES = [
  // Tall northern mountain massif & shoulders
  { cx: 345, cy: 56, rx: 66, ry: 44, weight: 1.4, rot: -0.14 },
  { cx: 294, cy: 78, rx: 56, ry: 36, weight: 1.0, rot: 0.22 },
  { cx: 398, cy: 84, rx: 56, ry: 38, weight: 1.04, rot: -0.18 },

  // Shipwreck Shores NW cape & connecting sandy neck
  { cx: 184, cy: 106, rx: 38, ry: 22, weight: 0.92, rot: -0.12 },
  { cx: 240, cy: 104, rx: 50, ry: 28, weight: 0.96, rot: 0.12 },

  // Broad central forested interior
  { cx: 286, cy: 156, rx: 68, ry: 48, weight: 1.15, rot: 0.0 },
  { cx: 364, cy: 148, rx: 64, ry: 46, weight: 1.15, rot: 0.0 },
  { cx: 214, cy: 186, rx: 46, ry: 34, weight: 0.98, rot: 0.18 },

  // East ridge / Jungle Pass
  { cx: 420, cy: 128, rx: 48, ry: 36, weight: 1.04, rot: -0.2 },

  // Skull Rock broad east headland
  { cx: 458, cy: 178, rx: 50, ry: 38, weight: 1.02, rot: 0.1 },
  { cx: 510, cy: 194, rx: 42, ry: 30, weight: 1.06, rot: 0.22 },

  // Southwest Pirate's Lookout bluff & jutting cape
  { cx: 192, cy: 230, rx: 46, ry: 34, weight: 1.08, rot: -0.22 },
  { cx: 222, cy: 204, rx: 36, ry: 28, weight: 0.9, rot: 0.0 },

  // South-center Cave of Whirlpool bluff & southern expanse
  { cx: 290, cy: 228, rx: 52, ry: 32, weight: 1.05, rot: 0.0 },
  { cx: 362, cy: 218, rx: 58, ry: 36, weight: 1.0, rot: 0.05 },
  { cx: 422, cy: 226, rx: 48, ry: 32, weight: 0.94, rot: -0.1 },

  // Southeast Treasure Cove sandy crescent & eastern protective spit
  { cx: 456, cy: 270, rx: 42, ry: 28, weight: 0.92, rot: 0.2 },
  { cx: 488, cy: 290, rx: 38, ry: 24, weight: 0.9, rot: -0.08 },
  { cx: 520, cy: 272, rx: 18, ry: 26, weight: 0.72, rot: 0.14 },

  // Offshore rocky islets
  { cx: 132, cy: 192, rx: 12, ry: 10, weight: 0.68, rot: 0.0 },
  { cx: 548, cy: 256, rx: 13, ry: 10, weight: 0.68, rot: 0.2 },
];

// Negative cutouts sculpting the wide western bay and irregular coves
const BAY_CUTOUTS = [
  // Wide western bay curving inward below Shipwreck Shores
  { cx: 196, cy: 146, rx: 42, ry: 28, weight: 1.12, rot: -0.12 },
  // Outer western bay opening
  { cx: 152, cy: 158, rx: 30, ry: 32, weight: 0.95, rot: 0.05 },
  // Bay between Pirate's Lookout and Cave of Whirlpool
  { cx: 244, cy: 268, rx: 28, ry: 24, weight: 0.94, rot: 0.0 },
  // South-central cove between Cave and Treasure Cove
  { cx: 362, cy: 268, rx: 50, ry: 26, weight: 0.98, rot: 0.0 },
  // Treasure Cove sheltered lagoon
  { cx: 472, cy: 264, rx: 24, ry: 16, weight: 0.92, rot: -0.1 },
  // Northeast bay between Jungle Pass and Skull Rock
  { cx: 468, cy: 124, rx: 30, ry: 24, weight: 0.85, rot: 0.1 },
  // Southeast bay between Skull Rock and Treasure Cove
  { cx: 506, cy: 238, rx: 28, ry: 18, weight: 0.88, rot: 0.0 },
];

// Elevation peaks & sculptural cliff formations
const HEIGHT_FEATURES = [
  // Tall jagged northern mountain peaks
  { cx: 342, cy: 36, rx: 28, ry: 22, weight: 2.75, rot: 0.12, sharp: true },
  { cx: 318, cy: 52, rx: 24, ry: 20, weight: 2.0, rot: -0.2, sharp: true },
  { cx: 362, cy: 48, rx: 22, ry: 18, weight: 1.5, rot: 0.15, sharp: true },
  // Parrot Point grassy ridge terrace
  { cx: 374, cy: 48, rx: 18, ry: 16, weight: 0.65, rot: 0.0, sharp: false },
  // Upper waterfall cliff shelf (north of waterfall at x 336, y 124)
  { cx: 334, cy: 120, rx: 38, ry: 22, weight: 1.28, rot: 0.0, sharp: false },
  // West interior hills
  { cx: 268, cy: 148, rx: 34, ry: 26, weight: 0.78, rot: 0.0, sharp: false },
  { cx: 222, cy: 184, rx: 26, ry: 22, weight: 0.68, rot: 0.2, sharp: false },
  // Jungle Pass ridges
  { cx: 408, cy: 124, rx: 32, ry: 22, weight: 0.82, rot: -0.2, sharp: false },
  { cx: 374, cy: 142, rx: 24, ry: 20, weight: 0.66, rot: 0.0, sharp: false },
  // Skull Rock headland massif
  { cx: 494, cy: 184, rx: 30, ry: 24, weight: 1.05, rot: 0.1, sharp: true },
  // Pirate's Lookout bluff
  { cx: 196, cy: 230, rx: 28, ry: 22, weight: 0.78, rot: 0.0, sharp: false },
  // Cave of Whirlpool cliff
  { cx: 290, cy: 230, rx: 32, ry: 18, weight: 0.86, rot: 0.0, sharp: false },
];

/**
 * Sample island silhouette mask and terrain height at reference coordinates (refX, refY).
 */
export function sampleIslandAtRef(refX, refY) {
  const noise = fbm2D(refX, refY);

  let landScore = 0;
  for (let i = 0; i < LAND_LOBES.length; i++) {
    const l = LAND_LOBES[i];
    landScore += l.weight * ellipseBlob(refX, refY, l.cx, l.cy, l.rx, l.ry, l.rot);
  }
  for (let i = 0; i < BAY_CUTOUTS.length; i++) {
    const b = BAY_CUTOUTS[i];
    landScore -= b.weight * ellipseBlob(refX, refY, b.cx, b.cy, b.rx, b.ry, b.rot);
  }

  // Irregular hand-drawn coastline perturbation
  landScore += noise * 0.082;

  const SEA_THRESHOLD = 0.33;
  const coastDelta = landScore - SEA_THRESHOLD;

  if (coastDelta <= 0) {
    const depth = Math.max(-0.55, coastDelta * 1.45);
    return {
      height: depth,
      landScore,
      coastDelta,
      isWaterfallPool: false,
      isSandZone: false,
      isInkRim: false,
    };
  }

  let height = Math.pow(Math.min(coastDelta, 1.45), 0.7) * 0.56;

  for (let i = 0; i < HEIGHT_FEATURES.length; i++) {
    const f = HEIGHT_FEATURES[i];
    const b = ellipseBlob(refX, refY, f.cx, f.cy, f.rx, f.ry, f.rot);
    height += f.weight * (f.sharp ? Math.pow(b, 1.22) : b);
  }

  // Carve the Hidden Waterfall splash basin around (336, 186)
  const poolMask = ellipseBlob(refX, refY, 336, 186, 20, 15, 0);
  if (poolMask > 0.12) {
    height = THREE.MathUtils.lerp(height, 0.14, Math.min(1, poolMask * 1.18));
  }

  // Saddle at Jungle Pass (402, 124)
  const passDip = ellipseBlob(refX, refY, 402, 124, 14, 12, 0);
  height -= passDip * 0.22;

  // Gentle sand flats at Treasure Cove (474, 284) & Western Bay shore (210, 145)
  const coveBeach = ellipseBlob(refX, refY, 474, 284, 38, 22, 0);
  if (coveBeach > 0.15) {
    height = THREE.MathUtils.lerp(height, 0.18, Math.min(0.65, coveBeach * 0.72));
  }

  const westBeach = ellipseBlob(refX, refY, 214, 144, 28, 22, -0.15);
  if (westBeach > 0.2) {
    height = THREE.MathUtils.lerp(height, 0.17, Math.min(0.55, westBeach * 0.6));
  }

  if (height > 0.35) {
    height += noise * 0.14 * Math.min(1, (height - 0.3) * 0.8);
  }

  const isWaterfallPool = poolMask > 0.44;
  // Larger sandy rim around the perimeter & bays
  const isSandZone =
    height < 0.34 ||
    coastDelta < 0.22 ||
    coveBeach > 0.32 ||
    westBeach > 0.34 ||
    ellipseBlob(refX, refY, 194, 112, 28, 18, 0) > 0.38;

  const isInkRim = coastDelta > 0 && coastDelta < 0.032;

  return {
    height: Math.max(0.01, height),
    landScore,
    coastDelta,
    isWaterfallPool,
    isSandZone,
    isInkRim,
  };
}

export function getTerrainHeightAtRef(refX, refY) {
  return sampleIslandAtRef(refX, refY).height;
}

export function getTerrainHeightAtWorld(worldX, worldZ) {
  const { refX, refY } = worldToRef(worldX, worldZ);
  return sampleIslandAtRef(refX, refY).height;
}

/**
 * Lightweight 2D DataTexture encoding shoreline distance/mask for the Sea shader.
 */
export function createCoastlineDataTexture(width = 256, height = 132) {
  const data = new Uint8Array(width * height * 4);

  for (let y = 0; y < height; y++) {
    const refY = ((height - 1 - y) / (height - 1)) * REF_HEIGHT;
    for (let x = 0; x < width; x++) {
      const refX = (x / (width - 1)) * REF_WIDTH;
      const sample = sampleIslandAtRef(refX, refY);

      const normCoast = THREE.MathUtils.clamp((sample.coastDelta + 0.35) / 0.7, 0, 1);
      const normHeight = THREE.MathUtils.clamp((sample.height + 0.5) / 3.0, 0, 1);

      const idx = (y * width + x) * 4;
      data[idx] = Math.round(normCoast * 255);
      data[idx + 1] = Math.round(normHeight * 255);
      data[idx + 2] = sample.isSandZone ? 255 : 0;
      data[idx + 3] = 255;
    }
  }

  const tex = new THREE.DataTexture(data, width, height, THREE.RGBAFormat);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}
