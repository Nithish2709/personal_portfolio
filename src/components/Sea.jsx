import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  WORLD_DEPTH,
  WORLD_WIDTH,
  createCoastlineDataTexture,
} from '../utils/islandTerrain';
import { SEA_LEVEL } from '../utils/seaWaves';
import usePrefersReducedMotion from '../utils/usePrefersReducedMotion';

const SEA_VERTEX_SHADER = /* glsl */ `
  uniform sampler2D uCoastTex;
  uniform vec2 uIslandBounds;
  uniform float uTime;

  varying vec2 vUv;
  varying vec2 vWorldXZ;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);

    vec2 coastUv = vec2(
      worldPos.x / uIslandBounds.x + 0.5,
      0.5 - worldPos.z / uIslandBounds.y
    );
    float inBounds = step(0.0, coastUv.x) * step(coastUv.x, 1.0)
                   * step(0.0, coastUv.y) * step(coastUv.y, 1.0);
    float coastVal = mix(0.0, texture2D(uCoastTex, clamp(coastUv, 0.0, 1.0)).r, inBounds);

    // Taper wave displacement right at the beach so water never pokes through sand
    float openWaterMask = 1.0 - smoothstep(0.40, 0.52, coastVal);

    // Exact wave equation mirrored in src/utils/seaWaves.js
    float w1 = sin(worldPos.x * 1.45 + uTime * 1.15 + sin(worldPos.z * 0.85) * 0.8);
    float w2 = cos(worldPos.z * 1.85 - uTime * 0.92 + worldPos.x * 0.55);
    float waveH = (w1 * 0.58 + w2 * 0.42) * 0.032 * openWaterMask;

    worldPos.y += waveH;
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
  uniform vec3 uInkColor;
  uniform vec3 uParchment;
  uniform float uTime;

  varying vec2 vUv;
  varying vec2 vWorldXZ;

  void main() {
    vec2 coastUv = vec2(
      vWorldXZ.x / uIslandBounds.x + 0.5,
      0.5 - vWorldXZ.y / uIslandBounds.y
    );

    float inBounds = step(0.0, coastUv.x) * step(coastUv.x, 1.0)
                   * step(0.0, coastUv.y) * step(coastUv.y, 1.0);

    vec4 sampleData = texture2D(uCoastTex, clamp(coastUv, 0.0, 1.0));
    float coastVal = mix(0.0, sampleData.r, inBounds);

    // Gentle layered hand-drawn wave bands matching the 3D swell
    float waveA = sin(vWorldXZ.x * 1.45 + uTime * 1.15 + sin(vWorldXZ.y * 0.85) * 0.8);
    float waveB = cos(vWorldXZ.y * 1.85 - uTime * 0.92 + vWorldXZ.x * 0.55);
    float waveLayer = waveA * 0.58 + waveB * 0.42;
    float waveStripe = smoothstep(0.36, 0.64, waveLayer) * (1.0 - smoothstep(0.72, 0.94, waveLayer));

    float shallowBand = smoothstep(0.24, 0.50, coastVal);
    vec3 waterCol = mix(uSeaDeep, uSeaShallow, shallowBand * 0.85);
    waterCol += vec3(0.055, 0.075, 0.07) * waveStripe;

    // Animated shoreline pulse for foam rings
    float pulse = sin(uTime * 1.2 + vWorldXZ.x * 1.4 + vWorldXZ.y * 1.2) * 0.008;
    float c = coastVal + pulse;

    // Crisp cream foam line hugging the island and offshore rocks
    float foamMain = smoothstep(0.455, 0.488, c) * (1.0 - smoothstep(0.506, 0.526, c));
    float foamOuter = smoothstep(0.415, 0.432, c) * (1.0 - smoothstep(0.445, 0.46, c));
    float foam = clamp(foamMain * 0.92 + foamOuter * 0.42, 0.0, 1.0);

    // Subtle hand-inked outline right along the water/sand edge
    float inkLine = smoothstep(0.488, 0.50, coastVal) * (1.0 - smoothstep(0.508, 0.52, coastVal));

    vec3 color = mix(waterCol, uFoamColor, foam);
    color = mix(color, uInkColor, inkLine * 0.55);

    // Soft aged-parchment edge fade at the perimeter of the map
    vec2 centered = abs(vUv - 0.5) * 2.0;
    float edgeDist = max(centered.x * 0.95, centered.y * 1.02);
    float parchmentFade = smoothstep(0.66, 0.98, edgeDist);
    color = mix(color, uParchment, parchmentFade);

    gl_FragColor = vec4(color, 1.0);
  }
`;

/**
 * Single-draw-call stylized teal sea with 3D wave displacement synchronized to
 * floating ships, shoreline foam, ink shoreline rim, and parchment edge fade.
 */
export default function Sea() {
  const matRef = useRef();
  const reducedMotion = usePrefersReducedMotion();
  const coastTex = useMemo(() => createCoastlineDataTexture(256, 132), []);

  const uniforms = useMemo(
    () => ({
      uCoastTex: { value: coastTex },
      uIslandBounds: { value: new THREE.Vector2(WORLD_WIDTH, WORLD_DEPTH) },
      uSeaDeep: { value: new THREE.Color('#2d6b7a') },
      uSeaShallow: { value: new THREE.Color('#559394') },
      uFoamColor: { value: new THREE.Color('#f1e4c6') },
      uInkColor: { value: new THREE.Color('#3b2a1a') },
      uParchment: { value: new THREE.Color('#e4cc96') },
      uTime: { value: 0 },
    }),
    [coastTex]
  );

  useFrame(({ clock }) => {
    if (!matRef.current || reducedMotion) return;
    matRef.current.uniforms.uTime.value = clock.getElapsedTime();
  });

  return (
    <mesh
      name="stylized-sea"
      position={[0, SEA_LEVEL, 0]}
      rotation={[-Math.PI / 2, 0, 0]}
      receiveShadow
    >
      <planeGeometry args={[WORLD_WIDTH * 1.5, WORLD_DEPTH * 1.7, 128, 72]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={SEA_VERTEX_SHADER}
        fragmentShader={SEA_FRAGMENT_SHADER}
        uniforms={uniforms}
      />
    </mesh>
  );
}
