import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getTerrainHeightAtWorld, refToWorld } from '../utils/islandTerrain';
import usePrefersReducedMotion from '../utils/usePrefersReducedMotion';

// Trail path in 640x330 reference coordinates tracing markers in exact order:
// 1 -> 2 -> 3 -> 4 -> 6 -> 7 -> 5 -> 8 (ending at the red X beside the chest)
export const TRAIL_WAYPOINTS_REF = [
  // Marker 1: Shipwreck Shores (western shore)
  [194, 110],
  [216, 108],
  [246, 94],
  // North-east along coastline & up across north ridge just below Marker 2 (Parrot Point)
  [276, 82],
  [310, 72],
  [344, 62],
  [368, 56],
  // Descend east and south-east to Marker 3 (Jungle Pass)
  [392, 66],
  [406, 92],
  [402, 124],
  // Continue south-west to Marker 4 (Hidden Waterfall) ledge
  [384, 138],
  [356, 146],
  [336, 154],
  // Follow western inland edge south, past cliff, to Marker 6 (Pirate's Lookout)
  [304, 144],
  [268, 156],
  [236, 174],
  [218, 202],
  [210, 232],
  // Run east along southern edge past Marker 7 (Cave of Whirlpool), then curve NE
  [232, 234],
  [268, 236],
  [302, 240],
  [336, 245],
  [370, 234],
  [414, 208],
  // Climb to Marker 5 (Skull Rock)
  [440, 194],
  [464, 184],
  // Descend SE along eastern coast to Treasure Cove, ending at the red X (Marker 8)
  [474, 208],
  [460, 234],
  [444, 260],
  [458, 282],
  [474, 284],
  [494, 284],
];

const TRAIL_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const TRAIL_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uDashColor;
  uniform vec3 uBorderColor;

  varying vec2 vUv;

  void main() {
    // Flow dashes steadily along the curve from 1 toward 8
    float phase = fract(vUv.x * 3.1 - uTime * 0.35);
    float dashMask = smoothstep(0.06, 0.12, phase) * (1.0 - smoothstep(0.56, 0.62, phase));

    // Soft ink edge across the ribbon width
    float edgeDist = abs(vUv.y - 0.5) * 2.0;
    float widthAlpha = 1.0 - smoothstep(0.72, 0.98, edgeDist);
    float borderMix = smoothstep(0.58, 0.85, edgeDist);

    float alpha = dashMask * widthAlpha * 0.92;
    if (alpha < 0.04) discard;

    vec3 color = mix(uDashColor, uBorderColor, borderMix * 0.5);
    gl_FragColor = vec4(color, alpha);
  }
`;

/**
 * Animated dashed dark-red (#8b1e1e) trail built from a terrain-following
 * THREE.CatmullRomCurve3 in the order 1 -> 2 -> 3 -> 4 -> 6 -> 7 -> 5 -> 8.
 */
export default function Trail() {
  const matRef = useRef();
  const reducedMotion = usePrefersReducedMotion();

  const geometry = useMemo(() => {
    const controlPts = TRAIL_WAYPOINTS_REF.map(([rx, ry]) => {
      const { x, z } = refToWorld(rx, ry);
      const y = getTerrainHeightAtWorld(x, z);
      return new THREE.Vector3(x, y, z);
    });

    const curve = new THREE.CatmullRomCurve3(controlPts, false, 'centripetal', 0.5);
    const segments = 260;
    const sampled = curve.getSpacedPoints(segments);

    const halfWidth = 0.072;
    const positions = new Float32Array((segments + 1) * 2 * 3);
    const uvs = new Float32Array((segments + 1) * 2 * 2);
    const indices = [];

    let cumulativeLen = 0;

    for (let i = 0; i <= segments; i++) {
      const curr = sampled[i];
      const prev = sampled[Math.max(0, i - 1)];
      const next = sampled[Math.min(segments, i + 1)];

      if (i > 0) {
        cumulativeLen += Math.hypot(curr.x - prev.x, curr.z - prev.z);
      }

      const tx = next.x - prev.x;
      const tz = next.z - prev.z;
      const len = Math.hypot(tx, tz) || 1;
      const nx = -tz / len;
      const nz = tx / len;

      const lx = curr.x + nx * halfWidth;
      const lz = curr.z + nz * halfWidth;
      const ly = getTerrainHeightAtWorld(lx, lz) + 0.055;

      const rx = curr.x - nx * halfWidth;
      const rz = curr.z - nz * halfWidth;
      const ry = getTerrainHeightAtWorld(rx, rz) + 0.055;

      const vIdx = i * 2;
      positions[vIdx * 3] = lx;
      positions[vIdx * 3 + 1] = ly;
      positions[vIdx * 3 + 2] = lz;

      positions[(vIdx + 1) * 3] = rx;
      positions[(vIdx + 1) * 3 + 1] = ry;
      positions[(vIdx + 1) * 3 + 2] = rz;

      uvs[vIdx * 2] = cumulativeLen;
      uvs[vIdx * 2 + 1] = 0;
      uvs[(vIdx + 1) * 2] = cumulativeLen;
      uvs[(vIdx + 1) * 2 + 1] = 1;

      if (i < segments) {
        const a = vIdx;
        const b = vIdx + 1;
        const c = vIdx + 2;
        const d = vIdx + 3;
        indices.push(a, b, c, b, d, c);
      }
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    geom.setIndex(indices);
    geom.computeVertexNormals();
    return geom;
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uDashColor: { value: new THREE.Color('#8b1e1e') },
      uBorderColor: { value: new THREE.Color('#3b2a1a') },
    }),
    []
  );

  useFrame(({ clock }) => {
    if (!matRef.current || reducedMotion) return;
    matRef.current.uniforms.uTime.value = clock.getElapsedTime();
  });

  return (
    <mesh name="dashed-red-trail" geometry={geometry} renderOrder={2}>
      <shaderMaterial
        ref={matRef}
        vertexShader={TRAIL_VERTEX_SHADER}
        fragmentShader={TRAIL_FRAGMENT_SHADER}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        side={THREE.DoubleSide}
        polygonOffset
        polygonOffsetFactor={-2}
      />
    </mesh>
  );
}
