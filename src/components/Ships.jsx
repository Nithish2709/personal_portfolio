import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { refToWorld } from '../utils/islandTerrain';
import { getPaintedGrainTexture, getToonGradientTexture } from '../utils/paintedTextures';
import {
  SEA_LEVEL,
  getSeaWaveHeight,
  getSeaWaveSlope,
} from '../utils/seaWaves';
import usePrefersReducedMotion from '../utils/usePrefersReducedMotion';
import InkToonMesh from './InkToonMesh';

function Galleon({ position, rotationY = 0, scale = 1, phase = 0 }) {
  const shipRef = useRef();
  const wakeGroupRef = useRef();
  const wakeRing1Ref = useRef();
  const wakeRing2Ref = useRef();
  const sailMainRef = useRef();
  const sailForeRef = useRef();
  const pennantRef = useRef();

  const reducedMotion = usePrefersReducedMotion();
  const toonGradient = useMemo(() => getToonGradientTexture(), []);
  const grainTex = useMemo(() => getPaintedGrainTexture(), []);

  useFrame(({ clock }) => {
    const t = reducedMotion ? 0 : clock.getElapsedTime();
    const waveY = getSeaWaveHeight(position[0], position[2], t);
    const slope = getSeaWaveSlope(position[0], position[2], t);

    // Transform world wave slope into the ship's local pitch/roll axes
    const cosY = Math.cos(rotationY);
    const sinY = Math.sin(rotationY);
    const localSlopeX = slope.dx * cosY - slope.dz * sinY;
    const localSlopeZ = slope.dx * sinY + slope.dz * cosY;

    if (shipRef.current) {
      shipRef.current.position.y = SEA_LEVEL + waveY;
      // Gentle roll & pitch locked to the sea surface slope
      shipRef.current.rotation.z =
        -localSlopeX * 0.75 + (reducedMotion ? 0 : Math.sin((t + phase) * 1.15) * 0.025);
      shipRef.current.rotation.x =
        localSlopeZ * 0.75 + (reducedMotion ? 0 : Math.cos((t + phase) * 0.9) * 0.018);
    }

    if (wakeGroupRef.current) {
      wakeGroupRef.current.position.y = SEA_LEVEL + waveY + 0.01;
    }

    // Expanding & fading wake rings around the hull waterline
    if (!reducedMotion) {
      const updateRing = (mesh, offset) => {
        if (!mesh) return;
        const p = ((t * 0.42 + phase * 0.17 + offset) % 1 + 1) % 1; // 0..1 loop
        const s = 0.88 + p * 0.85;
        mesh.scale.set(s * 0.85, s * 1.38, 1);
        mesh.material.opacity = (1 - p) * (1 - p) * 0.62;
      };
      updateRing(wakeRing1Ref.current, 0);
      updateRing(wakeRing2Ref.current, 0.5);

      // Billow sails gently in the wind
      const wt = t + phase;
      const billow = 1 + Math.sin(wt * 2.1) * 0.08;
      if (sailMainRef.current) {
        sailMainRef.current.scale.z = billow;
        sailMainRef.current.rotation.y = Math.sin(wt * 1.3) * 0.04;
      }
      if (sailForeRef.current) {
        sailForeRef.current.scale.z = 1 + Math.sin(wt * 2.1 + 0.6) * 0.07;
        sailForeRef.current.rotation.y = Math.sin(wt * 1.3 + 0.5) * 0.04;
      }
      if (pennantRef.current) {
        pennantRef.current.rotation.y = Math.sin(wt * 4.2) * 0.18;
      }
    } else {
      if (wakeRing1Ref.current) {
        wakeRing1Ref.current.scale.set(1.05, 1.5, 1);
        wakeRing1Ref.current.material.opacity = 0.45;
      }
      if (wakeRing2Ref.current) {
        wakeRing2Ref.current.material.opacity = 0;
      }
    }
  });

  return (
    <group position={[position[0], 0, position[2]]} scale={scale}>
      {/* Floating galleon body (lower hull sits below y=0 so waterline is visible) */}
      <group ref={shipRef} position={[0, SEA_LEVEL, 0]} rotation={[0, rotationY, 0]}>
        {/* Lower submerged/waterline hull */}
        <InkToonMesh
          color="#3e2614"
          outlineScale={1.06}
          position={[0, -0.02, 0]}
          scale={[0.72, 0.52, 1.6]}
        >
          <boxGeometry args={[0.45, 0.3, 0.66]} />
        </InkToonMesh>

        {/* Upper timber hull above waterline */}
        <InkToonMesh
          color="#6d4624"
          outlineScale={1.06}
          position={[0, 0.12, 0]}
          scale={[0.76, 0.46, 1.64]}
        >
          <boxGeometry args={[0.45, 0.3, 0.66]} />
        </InkToonMesh>

        {/* Tapered bow & raised stern quarterdeck */}
        <InkToonMesh
          color="#6d4624"
          outlineScale={1.07}
          position={[0, 0.11, 0.62]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[0.75, 1, 0.65]}
        >
          <coneGeometry args={[0.21, 0.32, 4]} />
        </InkToonMesh>
        <InkToonMesh
          color="#56351a"
          outlineScale={1.07}
          position={[0, 0.25, -0.36]}
          scale={[0.72, 0.56, 0.56]}
        >
          <boxGeometry args={[0.44, 0.3, 0.44]} />
        </InkToonMesh>

        {/* Bowsprit */}
        <InkToonMesh
          color="#462b15"
          outlineScale={1.1}
          position={[0, 0.23, 0.74]}
          rotation={[1.18, 0, 0]}
        >
          <cylinderGeometry args={[0.014, 0.024, 0.48, 5]} />
        </InkToonMesh>

        {/* Mainmast + billowing double sails */}
        <InkToonMesh color="#3b2a1a" outlineScale={1.1} position={[0, 0.66, -0.02]}>
          <cylinderGeometry args={[0.018, 0.026, 0.98, 6]} />
        </InkToonMesh>
        <group ref={sailMainRef} position={[0, 0.69, 0.04]}>
          <mesh scale={[1.05, 1, 0.38]}>
            <sphereGeometry args={[0.26, 10, 8, 0, Math.PI]} />
            <meshToonMaterial
              color="#efe2c2"
              gradientMap={toonGradient}
              map={grainTex}
              side={THREE.DoubleSide}
            />
          </mesh>
          <mesh position={[0, 0.29, 0]} scale={[0.78, 0.72, 0.32]}>
            <sphereGeometry args={[0.2, 8, 6, 0, Math.PI]} />
            <meshToonMaterial
              color="#e6d4ad"
              gradientMap={toonGradient}
              map={grainTex}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>

        {/* Foremast + sail */}
        <InkToonMesh color="#3b2a1a" outlineScale={1.1} position={[0, 0.54, 0.34]}>
          <cylinderGeometry args={[0.015, 0.021, 0.74, 6]} />
        </InkToonMesh>
        <group ref={sailForeRef} position={[0, 0.58, 0.38]}>
          <mesh scale={[0.82, 0.86, 0.34]}>
            <sphereGeometry args={[0.2, 8, 6, 0, Math.PI]} />
            <meshToonMaterial
              color="#efe2c2"
              gradientMap={toonGradient}
              map={grainTex}
              side={THREE.DoubleSide}
            />
          </mesh>
        </group>

        {/* Pirate pennant at masthead */}
        <mesh ref={pennantRef} position={[0.09, 1.12, -0.02]}>
          <boxGeometry args={[0.17, 0.09, 0.014]} />
          <meshBasicMaterial color="#1e1610" />
        </mesh>
      </group>

      {/* Waterline contact collar + looping expanding/fading wake rings */}
      <group
        ref={wakeGroupRef}
        position={[0, SEA_LEVEL + 0.01, 0]}
        rotation={[0, rotationY, 0]}
      >
        {/* Crisp foam collar right where hull meets water */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} scale={[0.72, 1.38, 1]}>
          <ringGeometry args={[0.31, 0.39, 24]} />
          <meshBasicMaterial color="#f2e6ca" transparent opacity={0.72} depthWrite={false} />
        </mesh>

        {/* Staggered expanding wake ring 1 */}
        <mesh ref={wakeRing1Ref} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.38, 0.44, 24]} />
          <meshBasicMaterial color="#f2e6ca" transparent opacity={0.5} depthWrite={false} />
        </mesh>

        {/* Staggered expanding wake ring 2 */}
        <mesh ref={wakeRing2Ref} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.38, 0.44, 24]} />
          <meshBasicMaterial color="#f2e6ca" transparent opacity={0.5} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Two galleons floating cleanly in open water well clear of the island coast.
 */
export default function Ships() {
  const leftPos = useMemo(() => {
    const { x, z } = refToWorld(132, 84);
    return [x, SEA_LEVEL, z];
  }, []);

  const rightPos = useMemo(() => {
    const { x, z } = refToWorld(520, 52);
    return [x, SEA_LEVEL, z];
  }, []);

  return (
    <group name="galleons-at-sea">
      {/* Top-left galleon in open NW sea */}
      <Galleon position={leftPos} rotationY={0.85} scale={0.82} phase={0.4} />
      {/* Larger top-right galleon in open NE sea */}
      <Galleon position={rightPos} rotationY={-0.62} scale={1.15} phase={2.1} />
    </group>
  );
}
