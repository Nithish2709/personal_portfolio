import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getTerrainHeightAtRef, refToWorld } from '../utils/islandTerrain';
import { getToonGradientTexture } from '../utils/paintedTextures';
import usePrefersReducedMotion from '../utils/usePrefersReducedMotion';
import InkToonMesh from './InkToonMesh';
import CaveOfWhirlpool from './landmarks/CaveOfWhirlpool';
import SkullRock from './landmarks/SkullRock';
import TreasureCove from './landmarks/TreasureCove';

function worldPos(refX, refY, offset = 0) {
  const { x, z } = refToWorld(refX, refY);
  const y = getTerrainHeightAtRef(refX, refY) + offset;
  return [x, y, z];
}

// Create a small painted canvas texture for the waving black pirate flag
function createPirateFlagTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 40;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1f1712';
  ctx.fillRect(0, 0, 64, 40);

  // Subtle tattered edge & white skull emblem
  ctx.fillStyle = '#efe3c6';
  ctx.beginPath();
  ctx.arc(32, 16, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(28, 21, 8, 5);

  ctx.fillStyle = '#1f1712';
  ctx.fillRect(29, 14, 2.2, 2.2);
  ctx.fillRect(33, 14, 2.2, 2.2);

  // Crossbones
  ctx.strokeStyle = '#efe3c6';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(22, 24);
  ctx.lineTo(42, 32);
  ctx.moveTo(42, 24);
  ctx.lineTo(22, 32);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Create a scrolling waterfall foam texture
function createWaterfallTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 64, 0);
  grad.addColorStop(0, '#6aa9b0');
  grad.addColorStop(0.5, '#cde8e8');
  grad.addColorStop(1, '#6aa9b0');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 128);

  for (let i = 0; i < 48; i++) {
    const x = (i * 17) % 60;
    const y = (i * 29) % 120;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 252, 240, 0.72)' : 'rgba(65, 128, 138, 0.45)';
    ctx.fillRect(x, y, 4, 18 + (i % 14));
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Create a faint swirling whirlpool disc texture
function createWhirlpoolTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, 128, 128);
  const cx = 64;
  const cy = 64;

  // Soft water ring
  const radial = ctx.createRadialGradient(cx, cy, 4, cx, cy, 60);
  radial.addColorStop(0, 'rgba(25, 62, 70, 0.78)');
  radial.addColorStop(0.6, 'rgba(72, 138, 146, 0.5)');
  radial.addColorStop(1, 'rgba(72, 138, 146, 0)');
  ctx.fillStyle = radial;
  ctx.beginPath();
  ctx.arc(cx, cy, 60, 0, Math.PI * 2);
  ctx.fill();

  // Spiral foam strokes
  ctx.strokeStyle = 'rgba(241, 228, 198, 0.65)';
  ctx.lineWidth = 2.2;
  for (let arm = 0; arm < 2; arm++) {
    ctx.beginPath();
    for (let t = 0.2; t < 11.5; t += 0.25) {
      const r = t * 4.4;
      const a = t + arm * Math.PI;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;
      if (t === 0.2) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Hand-painted 3D landmarks matching the Treasure Island reference map.
 */
export default function Landmarks() {
  const reducedMotion = usePrefersReducedMotion();
  const toonGradient = useMemo(() => getToonGradientTexture(), []);

  const flagGeoRef = useRef();
  const flagTex = useMemo(() => createPirateFlagTexture(), []);
  const waterfallTex = useMemo(() => createWaterfallTexture(), []);
  const whirlpoolTex = useMemo(() => createWhirlpoolTexture(), []);

  const splashRingRef = useRef();
  const parrotHeadRef = useRef();

  // Precompute terrain-anchored landmark world coordinates
  const coords = useMemo(
    () => ({
      skull: worldPos(494, 184, 0),
      lookout: worldPos(198, 232, 0),
      cave: worldPos(336, 234, 0),
      caveEntrance: worldPos(336, 246, 0.04),
      chest: worldPos(454, 282, 0),
      redX: worldPos(494, 284, 0.02),
      waterfallTop: worldPos(336, 134, 0),
      waterfallPool: worldPos(336, 186, 0.04),
      shipwreck: worldPos(176, 112, 0),
      parrot: worldPos(370, 48, 0),
      jungleBridge: worldPos(404, 126, 0.05),
    }),
    []
  );

  // Waterfall curved ribbon geometry
  const waterfallGeometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(0.56, 1.38, 6, 16);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i); // +0.69 (top) to -0.69 (bottom)
      const t = (0.69 - y) / 1.38; // 0 at top -> 1 at pool
      // Curve forward as water pours over the cliff edge
      const zCurve = Math.pow(t, 0.72) * 0.85;
      pos.setZ(i, zCurve);
    }
    geom.computeVertexNormals();
    return geom;
  }, []);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();

    // 1. Pirate's Lookout flag vertex wave
    if (flagGeoRef.current) {
      const pos = flagGeoRef.current.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i); // -0.22 to +0.22 (pinned on left edge)
        const dist = (x + 0.22) / 0.44;
        const zWave = Math.sin(t * 4.5 - x * 12) * 0.055 * dist;
        const yFlutter = Math.cos(t * 3.8 - x * 9) * 0.018 * dist;
        pos.setZ(i, zWave);
        pos.setY(i, pos.getY(i) * 0.999 + yFlutter * 0.04);
      }
      pos.needsUpdate = true;
    }

    // 2. Hidden Waterfall scrolling cascade & pulsing splash ring
    waterfallTex.offset.y = -(t * 1.15) % 1;
    if (splashRingRef.current) {
      const pulse = 1 + Math.sin(t * 3.4) * 0.08;
      splashRingRef.current.scale.set(pulse, pulse, 1);
    }

    // 3. Parrot idle head turn every few seconds
    if (parrotHeadRef.current) {
      const cycle = Math.sin(t * 0.85) * 0.45 + Math.sin(t * 2.1) * 0.12;
      parrotHeadRef.current.rotation.y = cycle;
    }
  });

  return (
    <group name="island-landmarks">
      {/* 1. SHIPWRECK SHORES — broken half-sunk ship on western shore */}
      <group position={coords.shipwreck} rotation={[0.18, 0.55, -0.32]}>
        {/* Broken main hull */}
        <InkToonMesh color="#5b3d24" outlineScale={1.07} position={[0, 0.12, 0]} scale={[1.45, 0.55, 0.68]}>
          <boxGeometry args={[0.42, 0.34, 0.42]} />
        </InkToonMesh>
        {/* Tilted bow plank */}
        <InkToonMesh color="#6e4a2b" outlineScale={1.08} position={[0.28, 0.18, 0]} rotation={[0, 0, -0.45]}>
          <coneGeometry args={[0.18, 0.34, 4]} />
        </InkToonMesh>
        {/* Snapped mast & crooked spar */}
        <InkToonMesh color="#4a311c" outlineScale={1.1} position={[0.02, 0.36, 0]} rotation={[0.1, 0, 0.25]}>
          <cylinderGeometry args={[0.024, 0.032, 0.55, 6]} />
        </InkToonMesh>
        <InkToonMesh color="#4a311c" outlineScale={1.1} position={[0.06, 0.42, 0]} rotation={[0, 0, 1.15]}>
          <cylinderGeometry args={[0.016, 0.018, 0.44, 6]} />
        </InkToonMesh>
        {/* Tattered sail */}
        <mesh position={[0.09, 0.36, 0.04]} rotation={[0.1, 0.15, 0.22]}>
          <planeGeometry args={[0.3, 0.22]} />
          <meshToonMaterial color="#e8d8b5" gradientMap={toonGradient} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* 2. PARROT POINT — colorful perched parrot on the north ridge */}
      <group position={coords.parrot} rotation={[0, -0.35, 0]}>
        {/* Wooden perch branch */}
        <InkToonMesh color="#5c3e23" outlineScale={1.1} position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.025, 0.035, 0.18, 6]} />
        </InkToonMesh>
        {/* Parrot body */}
        <InkToonMesh color="#c93628" outlineScale={1.08} position={[0, 0.24, 0]} scale={[0.85, 1.25, 0.85]}>
          <sphereGeometry args={[0.1, 8, 8]} />
        </InkToonMesh>
        {/* Tail feathers */}
        <InkToonMesh color="#2d6b7a" outlineScale={1.08} position={[0.06, 0.12, -0.05]} rotation={[0.45, 0, -0.2]}>
          <coneGeometry args={[0.035, 0.22, 5]} />
        </InkToonMesh>
        {/* Wing */}
        <InkToonMesh color="#c9a13b" outlineScale={1.08} position={[-0.06, 0.24, 0]} scale={[0.45, 0.9, 0.7]}>
          <sphereGeometry args={[0.08, 7, 7]} />
        </InkToonMesh>
        {/* Head + beak (animated turn) */}
        <group ref={parrotHeadRef} position={[0, 0.38, 0.02]}>
          <InkToonMesh color="#d63d2d" outlineScale={1.08}>
            <sphereGeometry args={[0.072, 8, 8]} />
          </InkToonMesh>
          <InkToonMesh color="#3b2a1a" outlineScale={1.12} position={[0, -0.01, 0.075]} rotation={[Math.PI / 2, 0, 0]}>
            <coneGeometry args={[0.026, 0.07, 5]} />
          </InkToonMesh>
        </group>
      </group>

      {/* 3. JUNGLE PASS — wooden rope bridge tucked between the east ridges */}
      <group position={coords.jungleBridge} rotation={[0.08, -0.45, 0]}>
        <InkToonMesh color="#6e4a2b" outlineScale={1.08} position={[0, 0.08, 0]} scale={[1, 0.2, 0.7]}>
          <boxGeometry args={[0.68, 0.16, 0.34]} />
        </InkToonMesh>
        {[-0.28, 0, 0.28].map((px, i) => (
          <group key={i} position={[px, 0.16, 0]}>
            <InkToonMesh color="#4f341d" outlineScale={1.12} position={[0, 0, 0.12]}>
              <cylinderGeometry args={[0.02, 0.022, 0.22, 5]} />
            </InkToonMesh>
            <InkToonMesh color="#4f341d" outlineScale={1.12} position={[0, 0, -0.12]}>
              <cylinderGeometry args={[0.02, 0.022, 0.22, 5]} />
            </InkToonMesh>
          </group>
        ))}
      </group>

      {/* 4. HIDDEN WATERFALL — rock ledge, animated water cascade, and splash pool */}
      <group name="hidden-waterfall">
        {/* Mossy ledge rocks flanking the top drop */}
        <InkToonMesh
          color="#6b543c"
          outlineScale={1.06}
          position={[coords.waterfallTop[0] - 0.34, coords.waterfallTop[1] + 0.05, coords.waterfallTop[2]]}
        >
          <dodecahedronGeometry args={[0.24, 0]} />
        </InkToonMesh>
        <InkToonMesh
          color="#6b543c"
          outlineScale={1.06}
          position={[coords.waterfallTop[0] + 0.34, coords.waterfallTop[1] + 0.05, coords.waterfallTop[2]]}
        >
          <dodecahedronGeometry args={[0.24, 0]} />
        </InkToonMesh>

        {/* Cascading water ribbon */}
        <mesh
          geometry={waterfallGeometry}
          position={[
            coords.waterfallTop[0],
            (coords.waterfallTop[1] + coords.waterfallPool[1]) * 0.5 + 0.08,
            coords.waterfallTop[2] + 0.36,
          ]}
        >
          <meshBasicMaterial map={waterfallTex} transparent opacity={0.92} side={THREE.DoubleSide} />
        </mesh>

        {/* Splash pool + animated foam ring at base */}
        <mesh position={coords.waterfallPool} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.58, 20]} />
          <meshToonMaterial color="#589da2" gradientMap={toonGradient} />
        </mesh>
        <mesh
          ref={splashRingRef}
          position={[coords.waterfallPool[0], coords.waterfallPool[1] + 0.02, coords.waterfallPool[2]]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[0.24, 0.42, 20]} />
          <meshBasicMaterial color="#f1e6cd" transparent opacity={0.78} />
        </mesh>
      </group>

      {/* 5. SKULL ROCK — deformed cranium, angled sockets, open jaw, rock pillar & palm */}
      <SkullRock position={coords.skull} />

      {/* 6. PIRATE'S LOOKOUT — wooden watchtower with waving black pirate flag */}
      <group position={coords.lookout}>
        {/* Four timber posts */}
        {[
          [-0.16, -0.16],
          [0.16, -0.16],
          [-0.16, 0.16],
          [0.16, 0.16],
        ].map(([px, pz], i) => (
          <InkToonMesh
            key={i}
            color="#6b4628"
            outlineScale={1.1}
            position={[px * 0.85, 0.38, pz * 0.85]}
            rotation={[pz * 0.25, 0, -px * 0.25]}
          >
            <cylinderGeometry args={[0.032, 0.042, 0.78, 6]} />
          </InkToonMesh>
        ))}
        {/* Lookout platform deck */}
        <InkToonMesh color="#7d5330" outlineScale={1.07} position={[0, 0.72, 0]}>
          <boxGeometry args={[0.42, 0.07, 0.42]} />
        </InkToonMesh>
        {/* Railing & canopy roof */}
        <InkToonMesh color="#5c3b21" outlineScale={1.08} position={[0, 0.86, 0]}>
          <boxGeometry args={[0.38, 0.06, 0.38]} />
        </InkToonMesh>
        <InkToonMesh color="#4a2f1a" outlineScale={1.07} position={[0, 1.06, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[0.34, 0.28, 4]} />
        </InkToonMesh>
        {/* Flagpole */}
        <InkToonMesh color="#3b2a1a" outlineScale={1.12} position={[0, 1.32, 0]}>
          <cylinderGeometry args={[0.015, 0.018, 0.45, 5]} />
        </InkToonMesh>
        {/* Waving black pirate flag */}
        <mesh position={[0.22, 1.42, 0]}>
          <planeGeometry ref={flagGeoRef} args={[0.44, 0.26, 10, 5]} />
          <meshBasicMaterial map={flagTex} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* 7. CAVE OF WHIRLPOOL — rocky cliff with arched opening, stalactites & swirl */}
      <CaveOfWhirlpool
        cavePosition={coords.cave}
        entrancePosition={coords.caveEntrance}
        whirlpoolTex={whirlpoolTex}
      />

      {/* 8. TREASURE COVE — open wooden chest, overflowing instanced coins & red X */}
      <TreasureCove chestPosition={coords.chest} redXPosition={coords.redX} />
    </group>
  );
}
