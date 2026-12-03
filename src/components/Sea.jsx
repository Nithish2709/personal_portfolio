import { useMemo } from 'react';
import * as THREE from 'three';
import {
  WORLD_DEPTH,
  WORLD_WIDTH,
  createCoastlineDataTexture,
} from '../utils/islandTerrain';

const SEA_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec2 vWorldXZ;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldXZ = worldPos.xz;
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const SEA_FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uCoastTex;
  uniform vec2 uIslandBounds;
  uniform vec3 uSeaDeep;
  uniform vec3 uSeaShallow;
  uniform vec3 uFoamColor;
  uniform vec3 uParchment;

  varying vec2 vUv;
  varying vec2 vWorldXZ;

  void main() {
    // Map world XZ into the island coastline texture UV [0..1]
    vec2 coastUv = vec2(
      vWorldXZ.x / uIslandBounds.x + 0.5,
      0.5 - vWorldXZ.y / uIslandBounds.y
    );

    float inBounds = step(0.0, coastUv.x) * step(coastUv.x, 1.0)
                   * step(0.0, coastUv.y) * step(coastUv.y, 1.0);

    vec4 sampleData = texture2D(uCoastTex, clamp(coastUv, 0.0, 1.0));
    // coastVal = 0.5 is exact shoreline (coastDelta = 0)
    float coastVal = mix(0.0, sampleData.r, inBounds);

    // Subtle hand-drawn wave contour ripples in world space
    float wavePattern = sin(vWorldXZ.x * 3.4 + sin(vWorldXZ.y * 2.1) * 1.2)
                      * cos(vWorldXZ.y * 4.2 + vWorldXZ.x * 0.7);
    float shallowBand = smoothstep(0.28, 0.50, coastVal);

    vec3 waterCol = mix(uSeaDeep, uSeaShallow, shallowBand * 0.85);
    waterCol += vec3(0.03, 0.04, 0.03) * smoothstep(0.45, 0.85, wavePattern);

    // Layered foam ring hugging the shoreline and offshore rocks
    float foamOuter = smoothstep(0.465, 0.495, coastVal) * (1.0 - smoothstep(0.51, 0.535, coastVal));
    float foamInner = smoothstep(0.43, 0.445, coastVal) * (1.0 - smoothstep(0.455, 0.47, coastVal));
    float foam = clamp(foamOuter * 0.85 + foamInner * 0.35, 0.0, 1.0);

    vec3 color = mix(waterCol, uFoamColor, foam);

    // Soft parchment vignette fade at outer map edges to match the reference border
    vec2 centered = abs(vUv - 0.5) * 2.0;
    float edgeDist = max(centered.x * 0.96, centered.y * 1.02);
    float parchmentFade = smoothstep(0.68, 0.98, edgeDist);
    color = mix(color, uParchment, parchmentFade);

    gl_FragColor = vec4(color, 1.0);
  }
`;

/**
 * Single-draw-call stylized sea plane with shoreline foam and parchment edge fade.
 * Wave animation will be activated in Step 7 (respecting prefers-reduced-motion).
 */
export default function Sea() {
  const coastTex = useMemo(() => createCoastlineDataTexture(256, 132), []);

  const uniforms = useMemo(
    () => ({
      uCoastTex: { value: coastTex },
      uIslandBounds: { value: new THREE.Vector2(WORLD_WIDTH, WORLD_DEPTH) },
      uSeaDeep: { value: new THREE.Color('#2d6b7a') },
      uSeaShallow: { value: new THREE.Color('#5a9899') },
      uFoamColor: { value: new THREE.Color('#efe4c4') },
      uParchment: { value: new THREE.Color('#e4cc96') },
    }),
    [coastTex]
  );

  return (
    <mesh
      name="stylized-sea"
      position={[0, 0.02, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <planeGeometry args={[WORLD_WIDTH * 1.5, WORLD_DEPTH * 1.7, 1, 1]} />
      <shaderMaterial
        vertexShader={SEA_VERTEX_SHADER}
        fragmentShader={SEA_FRAGMENT_SHADER}
        uniforms={uniforms}
      />
    </mesh>
  );
}
