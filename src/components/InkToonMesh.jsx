import { useMemo } from 'react';
import * as THREE from 'three';
import { getInkNoiseTexture, getToonGradientTexture } from '../utils/paintedTextures';

/**
 * Hand-painted toon mesh with an ink-brown (#3b2a1a) BackSide outline shell.
 * Wraps any Three.js geometry passed as children.
 */
export default function InkToonMesh({
  children,
  color = '#7a6246',
  outlineScale = 1.06,
  outlineColor = '#3b2a1a',
  useNoise = true,
  castShadow = true,
  receiveShadow = true,
  ...groupProps
}) {
  const gradientMap = useMemo(() => getToonGradientTexture(), []);
  const noiseMap = useMemo(() => (useNoise ? getInkNoiseTexture() : null), [useNoise]);

  return (
    <group {...groupProps}>
      <mesh castShadow={castShadow} receiveShadow={receiveShadow}>
        {children}
        <meshToonMaterial
          color={color}
          gradientMap={gradientMap}
          map={noiseMap}
        />
      </mesh>
      <mesh scale={outlineScale}>
        {children}
        <meshBasicMaterial color={outlineColor} side={THREE.BackSide} />
      </mesh>
    </group>
  );
}
