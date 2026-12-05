import { getTerrainHeightAtRef, worldToRef } from './islandTerrain';

export const SEA_LEVEL = 0.02;

/**
 * Exact wave height at world (x, z) and elapsed time (seconds).
 * Mirrored identically in Sea.jsx's vertex shader so ships and foam stay locked to the waves.
 */
export function getSeaWaveHeight(worldX, worldZ, time = 0) {
  const w1 = Math.sin(worldX * 1.45 + time * 1.15 + Math.sin(worldZ * 0.85) * 0.8);
  const w2 = Math.cos(worldZ * 1.85 - time * 0.92 + worldX * 0.55);
  return (w1 * 0.58 + w2 * 0.42) * 0.032;
}

/**
 * Estimate surface slope (dh/dx, dh/dz) for realistic ship pitch & roll on the waves.
 */
export function getSeaWaveSlope(worldX, worldZ, time = 0) {
  const eps = 0.2;
  const hx0 = getSeaWaveHeight(worldX - eps, worldZ, time);
  const hx1 = getSeaWaveHeight(worldX + eps, worldZ, time);
  const hz0 = getSeaWaveHeight(worldX, worldZ - eps, time);
  const hz1 = getSeaWaveHeight(worldX, worldZ + eps, time);
  return {
    dx: (hx1 - hx0) / (2 * eps),
    dz: (hz1 - hz0) / (2 * eps),
  };
}

/**
 * Quick check to verify open-sea coordinates stay well clear of land.
 */
export function isOpenSea(worldX, worldZ) {
  const { refX, refY } = worldToRef(worldX, worldZ);
  return getTerrainHeightAtRef(refX, refY) < -0.05;
}
