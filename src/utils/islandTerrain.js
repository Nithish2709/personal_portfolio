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

// Deterministic multi-octave trigonometric noise for organic coastal & ridge detail
function fbm2D(x, y) {
  const n1 = Math.sin(x * 0.065 + y * 0.045) * Math.cos(y * 0.072 - x * 0.038);
  const n2 = Math.sin(x * 0.14 - y * 0.11 + 1.3) * Math.cos(y * 0.15 + x * 0.09);
  const n3 = Math.sin(x * 0.29 + y * 0.23 + 2.7) * Math.cos(y * 0.27 - x * 0.21);
  return n1 * 0.55 + n2 * 0.3 + n3 * 0.15;
}

// Positive landmass lobes keyed directly to the 640x330 reference silhouette
const LAND_LOBES = [
  // Central mountain mass & northern shoulders
  { cx: 350, cy: 65, rx: 62, ry: 42, weight: 1.35, rot: -0.15 },
  { cx: 300, cy: 85, rx: 52, ry: 34, weight: 0.95, rot: 0.2 },
  { cx: 400, cy: 92, rx: 50, ry: 36, weight: 0.98, rot: -0.2 },

  // Shipwreck Shores NW peninsula & neck
  { cx: 188, cy: 108, rx: 32, ry: 20, weight: 0.82, rot: -0.1 },
  { cx: 242, cy: 108, rx: 46, ry: 28, weight: 0.92, rot: 0.1 },

  // Central forested interior
  { cx: 278, cy: 158, rx: 64, ry: 44, weight: 1.12, rot: 0.0 },
  { cx: 356, cy: 146, rx: 58, ry: 42, weight: 1.12, rot: 0.0 },
  { cx: 222, cy: 178, rx: 44, ry: 34, weight: 0.96, rot: 0.15 },

  // East ridge / Jungle Pass
  { cx: 414, cy: 132, rx: 44, ry: 34, weight: 1.0, rot: -0.2 },

  // Skull Rock east headland
  { cx: 452, cy: 176, rx: 46, ry: 34, weight: 0.98, rot: 0.1 },
  { cx: 502, cy: 192, rx: 38, ry: 28, weight: 1.02, rot: 0.2 },

  // Southwest Pirate's Lookout bluff
  { cx: 200, cy: 228, rx: 42, ry: 32, weight: 1.04, rot: -0.2 },
  { cx: 222, cy: 200, rx: 34, ry: 28, weight: 0.85, rot: 0.0 },

  // South-center Cave of Whirlpool bluff & southern interior
  { cx: 286, cy: 228, rx: 48, ry: 30, weight: 1.02, rot: 0.0 },
  { cx: 355, cy: 214, rx: 54, ry: 34, weight: 0.96, rot: 0.05 },
  { cx: 415, cy: 220, rx: 44, ry: 30, weight: 0.88, rot: -0.1 },

  // Southeast Treasure Cove peninsula & protective eastern spit
  { cx: 456, cy: 264, rx: 38, ry: 28, weight: 0.84, rot: 0.2 },
  { cx: 484, cy: 286, rx: 34, ry: 22, weight: 0.84, rot: -0.1 },
  { cx: 514, cy: 274, rx: 16, ry: 22, weight: 0.66, rot: 0.15 },

  // Offshore rocky outcrops
  { cx: 135, cy: 192, rx: 11, ry: 9, weight: 0.66, rot: 0.0 },
  { cx: 542, cy: 255, rx: 12, ry: 9, weight: 0.66, rot: 0.2 },
];

// Negative cutouts to sculpt bays, coves, and lagoons matching the reference
const BAY_CUTOUTS = [
  // Shipwreck Shores curved bay
  { cx: 204, cy: 146, rx: 30, ry: 22, weight: 0.92, rot: -0.15 },
  // West coast indent below Shipwreck Bay
  { cx: 156, cy: 174, rx: 22, ry: 28, weight: 0.78, rot: 0.0 },
  // Bay between Pirate's Lookout and Cave of Whirlpool
  { cx: 242, cy: 268, rx: 24, ry: 22, weight: 0.86, rot: 0.0 },
  // South-central cove between Cave and Treasure Cove
  { cx: 360, cy: 268, rx: 48, ry: 25, weight: 0.95, rot: 0.0 },
  // Treasure Cove sheltered lagoon
  { cx: 468, cy: 266, rx: 21, ry: 15, weight: 0.88, rot: -0.1 },
  // Northeast bay between Jungle Pass and Skull Rock
  { cx: 462, cy: 126, rx: 28, ry: 24, weight: 0.82, rot: 0.1 },
  // Southeast bay between Skull Rock and Treasure Cove
  { cx: 500, cy: 236, rx: 26, ry: 18, weight: 0.85, rot: 0.0 },
];

// Elevation peaks & sculptural landmarks
const HEIGHT_FEATURES = [
  // Tallest jagged northern mountain peak (near x 362, y 38)
  { cx: 360, cy: 40, rx: 26, ry: 22, weight: 2.35, rot: 0.1, sharp: true },
  { cx: 332, cy: 52, rx: 24, ry: 20, weight: 1.75, rot: -0.2, sharp: true },
  { cx: 374, cy: 46, rx: 20, ry: 18, weight: 0.95, rot: 0.0, sharp: false }, // Parrot Point ledge
  // Upper waterfall cliff ridge (north of waterfall at x 325, y 126)
  { cx: 325, cy: 124, rx: 36, ry: 20, weight: 1.1, rot: 0.0, sharp: false },
  // West interior hills
  { cx: 264, cy: 146, rx: 34, ry: 26, weight: 0.72, rot: 0.0, sharp: false },
  { cx: 226, cy: 176, rx: 26, ry: 22, weight: 0.68, rot: 0.2, sharp: false },
  // Jungle Pass ridges
  { cx: 406, cy: 124, rx: 30, ry: 22, weight: 0.78, rot: -0.2, sharp: false },
  { cx: 370, cy: 142, rx: 26, ry: 20, weight: 0.65, rot: 0.0, sharp: false },
  // Skull Rock massif
  { cx: 492, cy: 184, rx: 28, ry: 24, weight: 1.15, rot: 0.1, sharp: true },
  // Pirate's Lookout bluff
  { cx: 198, cy: 230, rx: 26, ry: 22, weight: 0.72, rot: 0.0, sharp: false },
  // Cave of Whirlpool cliff
  { cx: 284, cy: 232, rx: 32, ry: 18, weight: 0.76, rot: 0.0, sharp: false },
];

/**
 * Sample island silhouette mask and terrain height at reference coordinates (refX, refY).
 * Returns { height, landScore, isWaterfallPool, isSandZone }.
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

  // Organic coastline jitter
  landScore += noise * 0.065;

  // Sea level threshold
  const SEA_THRESHOLD = 0.34;
  const coastDelta = landScore - SEA_THRESHOLD;

  if (coastDelta <= 0) {
    // Smoothly descend below sea level for clean shoreline intersection
    const depth = Math.max(-0.55, coastDelta * 1.45);
    return {
      height: depth,
      landScore,
      coastDelta,
      isWaterfallPool: false,
      isSandZone: false,
    };
  }

  // Base rolling island height above sea level
  let height = Math.pow(Math.min(coastDelta, 1.4), 0.72) * 0.58;

  // Add mountain peaks, ridges, and headlands
  for (let i = 0; i < HEIGHT_FEATURES.length; i++) {
    const f = HEIGHT_FEATURES[i];
    const b = ellipseBlob(refX, refY, f.cx, f.cy, f.rx, f.ry, f.rot);
    height += f.weight * (f.sharp ? Math.pow(b, 1.25) : b);
  }

  // Carve the Hidden Waterfall splash basin around (325, 182)
  const poolMask = ellipseBlob(refX, refY, 326, 182, 20, 15, 0);
  if (poolMask > 0.12) {
    height = THREE.MathUtils.lerp(height, 0.16, Math.min(1, poolMask * 1.15));
  }

  // Subtle carved saddle at Jungle Pass (402, 124)
  const passDip = ellipseBlob(refX, refY, 402, 124, 14, 12, 0);
  height -= passDip * 0.22;

  // Flatten Treasure Cove beach slightly so chest & X sit neatly on sand
  const coveBeach = ellipseBlob(refX, refY, 476, 282, 34, 20, 0);
  if (coveBeach > 0.15) {
    height = THREE.MathUtils.lerp(height, 0.2, Math.min(0.65, coveBeach * 0.7));
  }

  // Add crisp micro-relief on upper ridges
  if (height > 0.35) {
    height += noise * 0.12 * Math.min(1, (height - 0.3) * 0.8);
  }

  const isWaterfallPool = poolMask > 0.42;
  const isSandZone =
    height < 0.24 ||
    coveBeach > 0.35 ||
    ellipseBlob(refX, refY, 198, 114, 24, 15, 0) > 0.45;

  return {
    height: Math.max(0.01, height),
    landScore,
    coastDelta,
    isWaterfallPool,
    isSandZone,
  };
}

/**
 * Query exact 3D terrain Y height at reference coordinates (refX, refY).
 */
export function getTerrainHeightAtRef(refX, refY) {
  return sampleIslandAtRef(refX, refY).height;
}

/**
 * Query exact 3D terrain Y height at world coordinates (worldX, worldZ).
 */
export function getTerrainHeightAtWorld(worldX, worldZ) {
  const { refX, refY } = worldToRef(worldX, worldZ);
  return sampleIslandAtRef(refX, refY).height;
}

/**
 * Build a lightweight 2D DataTexture encoding the island's shoreline distance/mask
 * for the sea shader (1 draw call foam & shallow-water coloration).
 */
export function createCoastlineDataTexture(width = 256, height = 132) {
  const data = new Uint8Array(width * height * 4);

  for (let y = 0; y < height; y++) {
    // Flip V so texture UV (0,0) bottom-left aligns cleanly with PlaneGeometry
    const refY = ((height - 1 - y) / (height - 1)) * REF_HEIGHT;
    for (let x = 0; x < width; x++) {
      const refX = (x / (width - 1)) * REF_WIDTH;
      const sample = sampleIslandAtRef(refX, refY);

      // Map coastDelta [-0.35 .. +0.35] into [0 .. 255] where ~128 is the shoreline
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
