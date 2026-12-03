import { useMemo } from 'react';
import * as THREE from 'three';
import {
  REF_HEIGHT,
  REF_WIDTH,
  WORLD_DEPTH,
  WORLD_WIDTH,
  getTerrainHeightAtRef,
  refToWorld,
  sampleIslandAtRef,
} from '../utils/islandTerrain';

// Palette colors matching the reference map
const COLOR_SEABED = new THREE.Color('#2d6b7a');
const COLOR_SAND = new THREE.Color('#d8b878');
const COLOR_SAND_DARK = new THREE.Color('#c4a05e');
const COLOR_GRASS = new THREE.Color('#47703c');
const COLOR_FOREST = new THREE.Color('#2f5d3a');
const COLOR_ROCK = new THREE.Color('#7a6246');
const COLOR_PEAK = new THREE.Color('#5a4531');
const COLOR_POOL = new THREE.Color('#4b8f94');

/**
 * Single-draw-call sculpted island terrain built from the reference heightfield,
 * plus minimal low-poly placeholder volumes for key vertical landmarks.
 */
export default function Island() {
  const geometry = useMemo(() => {
    const segX = 220;
    const segZ = 114;
    const geom = new THREE.PlaneGeometry(WORLD_WIDTH, WORLD_DEPTH, segX, segZ);
    geom.rotateX(-Math.PI / 2);

    const pos = geom.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const tempColor = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i);

      // Map world coordinates back to 640x330 reference pixel space
      const refX = (vx / WORLD_WIDTH + 0.5) * REF_WIDTH;
      const refY = (vz / WORLD_DEPTH + 0.5) * REF_HEIGHT;

      const sample = sampleIslandAtRef(refX, refY);
      pos.setY(i, sample.height);

      // Assign hand-painted palette vertex colors by elevation and zone
      const h = sample.height;
      if (h <= 0.01) {
        tempColor.copy(COLOR_SEABED);
      } else if (sample.isWaterfallPool) {
        tempColor.copy(COLOR_POOL);
      } else if (sample.isSandZone && h < 0.34) {
        const t = THREE.MathUtils.clamp(h / 0.34, 0, 1);
        tempColor.lerpColors(COLOR_SAND, COLOR_SAND_DARK, t * 0.45);
      } else if (h < 0.45) {
        const t = THREE.MathUtils.clamp((h - 0.18) / 0.27, 0, 1);
        tempColor.lerpColors(COLOR_SAND, COLOR_GRASS, t);
      } else if (h < 1.15) {
        const t = THREE.MathUtils.clamp((h - 0.45) / 0.7, 0, 1);
        tempColor.lerpColors(COLOR_GRASS, COLOR_FOREST, t);
      } else if (h < 1.85) {
        const t = THREE.MathUtils.clamp((h - 1.15) / 0.7, 0, 1);
        tempColor.lerpColors(COLOR_FOREST, COLOR_ROCK, t);
      } else {
        const t = THREE.MathUtils.clamp((h - 1.85) / 0.9, 0, 1);
        tempColor.lerpColors(COLOR_ROCK, COLOR_PEAK, t);
      }

      colors[i * 3] = tempColor.r;
      colors[i * 3 + 1] = tempColor.g;
      colors[i * 3 + 2] = tempColor.b;
    }

    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geom.computeVertexNormals();
    return geom;
  }, []);

  // Placeholder coordinates for primary vertical landmarks (to be replaced with full models in later steps)
  const landmarks = useMemo(() => {
    const waterfallPos = refToWorld(325, 158);
    const skullPos = refToWorld(492, 184);
    const lookoutPos = refToWorld(196, 232);
    const covePos = refToWorld(464, 286);
    const shipPos = refToWorld(176, 110);

    return {
      waterfall: [waterfallPos.x, getTerrainHeightAtRef(325, 158), waterfallPos.z],
      skull: [skullPos.x, getTerrainHeightAtRef(492, 184), skullPos.z],
      lookout: [lookoutPos.x, getTerrainHeightAtRef(196, 232), lookoutPos.z],
      cove: [covePos.x, getTerrainHeightAtRef(464, 286), covePos.z],
      shipwreck: [shipPos.x, getTerrainHeightAtRef(176, 110), shipPos.z],
    };
  }, []);

  return (
    <group name="treasure-island">
      {/* Main single-draw-call sculpted island terrain */}
      <mesh geometry={geometry} receiveShadow castShadow>
        <meshStandardMaterial
          vertexColors
          roughness={0.95}
          metalness={0}
          flatShading={false}
        />
      </mesh>

      {/* Lightweight placeholder volumes for primary landmarks (replaced in Step 7) */}
      <group name="landmark-placeholders">
        {/* Waterfall ribbon placeholder */}
        <mesh position={[landmarks.waterfall[0], landmarks.waterfall[1] - 0.15, landmarks.waterfall[2] + 0.15]}>
          <boxGeometry args={[0.42, 0.72, 0.12]} />
          <meshStandardMaterial color="#cfe9eb" roughness={0.6} />
        </mesh>

        {/* Skull Rock boulder placeholder */}
        <mesh position={[landmarks.skull[0], landmarks.skull[1] + 0.25, landmarks.skull[2]]}>
          <dodecahedronGeometry args={[0.52, 0]} />
          <meshStandardMaterial color="#b9a37e" roughness={0.95} flatShading />
        </mesh>

        {/* Pirate's Lookout tower placeholder */}
        <group position={landmarks.lookout}>
          <mesh position={[0, 0.35, 0]}>
            <cylinderGeometry args={[0.14, 0.2, 0.7, 6]} />
            <meshStandardMaterial color="#6e4a2b" roughness={0.9} flatShading />
          </mesh>
          <mesh position={[0.12, 0.76, 0]}>
            <boxGeometry args={[0.24, 0.14, 0.03]} />
            <meshStandardMaterial color="#2b2118" roughness={0.9} />
          </mesh>
        </group>

        {/* Treasure Cove chest + X placeholder */}
        <group position={landmarks.cove}>
          <mesh position={[-0.18, 0.12, 0]}>
            <boxGeometry args={[0.28, 0.2, 0.2]} />
            <meshStandardMaterial color="#8c5a2b" roughness={0.85} />
          </mesh>
          <mesh position={[0.25, 0.04, 0.04]} rotation={[-Math.PI / 2, 0, Math.PI / 4]}>
            <boxGeometry args={[0.32, 0.08, 0.02]} />
            <meshStandardMaterial color="#b3261e" roughness={0.8} />
          </mesh>
          <mesh position={[0.25, 0.04, 0.04]} rotation={[-Math.PI / 2, 0, -Math.PI / 4]}>
            <boxGeometry args={[0.32, 0.08, 0.02]} />
            <meshStandardMaterial color="#b3261e" roughness={0.8} />
          </mesh>
        </group>

        {/* Shipwreck Shores hull placeholder */}
        <mesh position={[landmarks.shipwreck[0], 0.1, landmarks.shipwreck[2]]} rotation={[0.22, 0.4, -0.35]}>
          <boxGeometry args={[0.48, 0.2, 0.22]} />
          <meshStandardMaterial color="#593c23" roughness={0.9} flatShading />
        </mesh>
      </group>
    </group>
  );
}
