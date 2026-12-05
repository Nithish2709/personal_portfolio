import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { getToonGradientTexture } from '../utils/paintedTextures';
import usePrefersReducedMotion from '../utils/usePrefersReducedMotion';

const INITIAL_CLOUDS = [
  { pos: [-5.8, 3.6, -4.3], scale: 1.0, speed: 0.12 },
  { pos: [-0.8, 4.1, -4.8], scale: 1.25, speed: 0.09 },
  { pos: [4.6, 3.8, -4.4], scale: 0.95, speed: 0.11 },
];

/**
 * Subtle warm-cream low-poly clouds drifting slowly across the upper horizon.
 */
export default function Clouds() {
  const groupRefs = useRef([]);
  const reducedMotion = usePrefersReducedMotion();
  const toonGradient = useMemo(() => getToonGradientTexture(), []);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    groupRefs.current.forEach((grp, idx) => {
      if (!grp) return;
      grp.position.x += INITIAL_CLOUDS[idx].speed * delta;
      if (grp.position.x > 10.5) grp.position.x = -10.5;
    });
  });

  return (
    <group name="drifting-clouds">
      {INITIAL_CLOUDS.map((cloud, idx) => (
        <group
          key={idx}
          ref={(el) => {
            groupRefs.current[idx] = el;
          }}
          position={cloud.pos}
          scale={cloud.scale}
        >
          <mesh position={[0, 0, 0]}>
            <dodecahedronGeometry args={[0.38, 0]} />
            <meshToonMaterial color="#f5ebd1" gradientMap={toonGradient} transparent opacity={0.85} />
          </mesh>
          <mesh position={[0.32, -0.05, 0.05]}>
            <dodecahedronGeometry args={[0.28, 0]} />
            <meshToonMaterial color="#f5ebd1" gradientMap={toonGradient} transparent opacity={0.85} />
          </mesh>
          <mesh position={[-0.3, -0.06, -0.04]}>
            <dodecahedronGeometry args={[0.26, 0]} />
            <meshToonMaterial color="#f5ebd1" gradientMap={toonGradient} transparent opacity={0.85} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
