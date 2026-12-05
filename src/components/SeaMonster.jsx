import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { refToWorld } from '../utils/islandTerrain';
import { SEA_LEVEL, getSeaWaveHeight } from '../utils/seaWaves';
import usePrefersReducedMotion from '../utils/usePrefersReducedMotion';
import InkToonMesh from './InkToonMesh';

const SURFACING_CYCLE_SECONDS = 24;

/**
 * Large, menacing sea serpent in the eastern sea (clear of ships & island).
 * Emerges, rears its head slightly, and sinks back with a splash of foam
 * on a 24-second loop.
 */
export default function SeaMonster() {
  const serpentRef = useRef();
  const neckGroupRef = useRef();
  const splashRef1 = useRef();
  const splashRef2 = useRef();
  const reducedMotion = usePrefersReducedMotion();

  // Positioned in open eastern sea: clear of Skull Rock (~540), SE rock (548,256), and NE galleon (520,52)
  const basePos = useMemo(() => {
    const { x, z } = refToWorld(584, 158);
    return [x, SEA_LEVEL, z];
  }, []);

  useFrame(({ clock }) => {
    const t = reducedMotion ? 0 : clock.getElapsedTime();
    const waveY = getSeaWaveHeight(basePos[0], basePos[2], t);

    if (reducedMotion) {
      if (serpentRef.current) {
        serpentRef.current.position.y = SEA_LEVEL + waveY + 0.05;
        serpentRef.current.rotation.z = 0;
      }
      if (neckGroupRef.current) {
        neckGroupRef.current.rotation.z = 0.08;
      }
      if (splashRef1.current) {
        splashRef1.current.position.y = SEA_LEVEL + waveY + 0.012;
        splashRef1.current.scale.set(1.2, 1.8, 1);
        splashRef1.current.material.opacity = 0.55;
      }
      if (splashRef2.current) {
        splashRef2.current.material.opacity = 0;
      }
      return;
    }

    // Smooth 24s cycle: submerged lurk -> surge up -> rear head -> sink back
    const phase = (t % SURFACING_CYCLE_SECONDS) / SURFACING_CYCLE_SECONDS; // 0..1
    // Emergence bell curve peaking at phase ~ 0.36
    const emerge = Math.max(0, Math.sin(phase * Math.PI * 1.45));
    const smoothEmerge = emerge * emerge * (3 - 2 * emerge);

    if (serpentRef.current) {
      // Sinks deep (-0.52) when submerged, rises high (+0.26) when surfacing
      serpentRef.current.position.y = SEA_LEVEL + waveY - 0.52 + smoothEmerge * 0.78;
      serpentRef.current.rotation.z = Math.sin(t * 1.1) * 0.045 * smoothEmerge;
      serpentRef.current.rotation.x = Math.cos(t * 0.85) * 0.03 * smoothEmerge;
    }

    if (neckGroupRef.current) {
      // Rears its head slightly upward/backward near peak emergence
      neckGroupRef.current.rotation.z = -0.08 + smoothEmerge * 0.24 + Math.sin(t * 1.6) * 0.04;
    }

    // Foam splash rings expand and flare as the creature breaks the surface & sinks
    const splashActivity = Math.sin(Math.min(1, smoothEmerge * 1.4) * Math.PI);
    const updateSplash = (mesh, offset) => {
      if (!mesh) return;
      const p = ((t * 0.7 + offset) % 1 + 1) % 1;
      const s = 0.8 + p * 1.15;
      mesh.position.y = SEA_LEVEL + waveY + 0.012;
      mesh.scale.set(s * 1.15, s * 1.85, 1);
      mesh.material.opacity = (1 - p) * (0.25 + splashActivity * 0.65);
    };
    updateSplash(splashRef1.current, 0);
    updateSplash(splashRef2.current, 0.5);
  });

  // Hump dorsal spine offsets
  const humpSpines = [-0.14, -0.03, 0.08];

  return (
    <group position={[basePos[0], 0, basePos[2]]} rotation={[0, -0.32, 0]} name="sea-serpent">
      {/* Main scaled-up (~2.5x) menacing serpent body */}
      <group ref={serpentRef} position={[0, SEA_LEVEL, 0]} scale={2.35}>
        {/* Neck + fierce dragon-serpent head */}
        <group ref={neckGroupRef} position={[-0.3, 0.08, 0.02]}>
          {/* Thick arched neck */}
          <InkToonMesh color="#182e24" outlineScale={1.07} position={[0, 0.16, 0]} rotation={[0, 0, 0.18]}>
            <cylinderGeometry args={[0.072, 0.115, 0.42, 8]} />
          </InkToonMesh>

          {/* Neck dorsal spines */}
          {[0.08, 0.18, 0.28].map((sy, idx) => (
            <InkToonMesh
              key={`neck-spine-${idx}`}
              color="#0e1b15"
              outlineScale={1.1}
              position={[0.065, sy, 0]}
              rotation={[0, 0, -0.9]}
            >
              <coneGeometry args={[0.024, 0.085, 4]} />
            </InkToonMesh>
          ))}

          {/* Head */}
          <group position={[-0.08, 0.37, 0.02]} rotation={[0, 0, -0.15]}>
            {/* Skull / cranium */}
            <InkToonMesh color="#1d362a" outlineScale={1.07} scale={[1.35, 0.88, 0.92]}>
              <sphereGeometry args={[0.095, 9, 8]} />
            </InkToonMesh>
            {/* Snout */}
            <InkToonMesh color="#182d23" outlineScale={1.08} position={[-0.11, -0.015, 0]} scale={[1.3, 0.62, 0.72]}>
              <boxGeometry args={[0.11, 0.09, 0.1]} />
            </InkToonMesh>
            {/* Open menacing lower jaw */}
            <InkToonMesh
              color="#14261d"
              outlineScale={1.09}
              position={[-0.09, -0.065, 0]}
              rotation={[0, 0, 0.28]}
              scale={[1.15, 0.38, 0.6]}
            >
              <boxGeometry args={[0.11, 0.07, 0.09]} />
            </InkToonMesh>

            {/* Visible glowing amber eyes on both sides */}
            <mesh position={[-0.045, 0.025, 0.076]}>
              <sphereGeometry args={[0.022, 7, 7]} />
              <meshBasicMaterial color="#ebb038" />
            </mesh>
            <mesh position={[-0.048, 0.025, 0.093]}>
              <sphereGeometry args={[0.01, 6, 6]} />
              <meshBasicMaterial color="#140c06" />
            </mesh>
            <mesh position={[-0.045, 0.025, -0.076]}>
              <sphereGeometry args={[0.022, 7, 7]} />
              <meshBasicMaterial color="#ebb038" />
            </mesh>
            <mesh position={[-0.048, 0.025, -0.093]}>
              <sphereGeometry args={[0.01, 6, 6]} />
              <meshBasicMaterial color="#140c06" />
            </mesh>

            {/* Jagged head crest */}
            <InkToonMesh color="#0f1f18" outlineScale={1.1} position={[0.04, 0.085, 0]} rotation={[0, 0, -0.45]}>
              <coneGeometry args={[0.032, 0.13, 4]} />
            </InkToonMesh>
            <InkToonMesh color="#0f1f18" outlineScale={1.1} position={[0.08, 0.055, 0]} rotation={[0, 0, -0.68]}>
              <coneGeometry args={[0.024, 0.095, 4]} />
            </InkToonMesh>
          </group>
        </group>

        {/* Hump 1 (front arch) */}
        <group position={[-0.03, 0.05, 0]}>
          <InkToonMesh
            color="#182e24"
            outlineScale={1.06}
            rotation={[0, 0, Math.PI / 2]}
            scale={[1.05, 1.55, 0.88]}
          >
            <capsuleGeometry args={[0.082, 0.16, 4, 8]} />
          </InkToonMesh>
          {humpSpines.map((sx, i) => (
            <InkToonMesh
              key={`h1-${i}`}
              color="#0e1b15"
              outlineScale={1.1}
              position={[sx, 0.1, 0]}
            >
              <coneGeometry args={[0.024, 0.08, 4]} />
            </InkToonMesh>
          ))}
        </group>

        {/* Hump 2 (mid arch) */}
        <group position={[0.26, 0.04, -0.04]}>
          <InkToonMesh
            color="#14281f"
            outlineScale={1.06}
            rotation={[0, 0, Math.PI / 2]}
            scale={[0.96, 1.48, 0.84]}
          >
            <capsuleGeometry args={[0.075, 0.14, 4, 8]} />
          </InkToonMesh>
          {humpSpines.map((sx, i) => (
            <InkToonMesh
              key={`h2-${i}`}
              color="#0e1b15"
              outlineScale={1.1}
              position={[sx * 0.85, 0.09, 0]}
            >
              <coneGeometry args={[0.022, 0.072, 4]} />
            </InkToonMesh>
          ))}
        </group>

        {/* Hump 3 (rear arch) */}
        <group position={[0.51, 0.02, -0.02]}>
          <InkToonMesh
            color="#12231b"
            outlineScale={1.07}
            rotation={[0, 0, Math.PI / 2]}
            scale={[0.82, 1.35, 0.78]}
          >
            <capsuleGeometry args={[0.064, 0.11, 4, 8]} />
          </InkToonMesh>
          <InkToonMesh color="#0e1b15" outlineScale={1.1} position={[0, 0.075, 0]}>
            <coneGeometry args={[0.02, 0.065, 4]} />
          </InkToonMesh>
        </group>

        {/* Whipping spiked tail fin */}
        <InkToonMesh
          color="#12231b"
          outlineScale={1.08}
          position={[0.74, 0.06, 0.04]}
          rotation={[0, 0, -0.52]}
        >
          <coneGeometry args={[0.055, 0.24, 5]} />
        </InkToonMesh>
      </group>

      {/* Waterline foam splash rings around the serpent */}
      <mesh
        ref={splashRef1}
        position={[0.1, SEA_LEVEL + 0.012, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[0.62, 0.78, 28]} />
        <meshBasicMaterial color="#f1e4c6" transparent opacity={0.55} depthWrite={false} />
      </mesh>
      <mesh
        ref={splashRef2}
        position={[0.1, SEA_LEVEL + 0.012, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[0.62, 0.78, 28]} />
        <meshBasicMaterial color="#f1e4c6" transparent opacity={0.4} depthWrite={false} />
      </mesh>
    </group>
  );
}
