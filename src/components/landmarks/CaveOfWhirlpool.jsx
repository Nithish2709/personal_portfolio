import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import usePrefersReducedMotion from '../../utils/usePrefersReducedMotion';
import { getLandmarkMaterials } from './sharedMaterials';

// Rough-cut arch profile points (width = 1.14, height = 0.76 -> 1.5x ratio)
const ROUGH_ARCH_POINTS = [
  [-0.57, -0.36],
  [-0.55, 0.14],
  [-0.51, 0.36],
  [-0.41, 0.53],
  [-0.27, 0.67],
  [-0.12, 0.73],
  [0.0, 0.76],
  [0.14, 0.72],
  [0.29, 0.65],
  [0.43, 0.51],
  [0.52, 0.34],
  [0.56, 0.12],
  [0.57, -0.36],
];

/**
 * Marker 7: Cave of Whirlpool (directly south of Hidden Waterfall at refX=336)
 * - Grey-brown #5a4d3c cliff with moss-covered top, sandy base, jagged side outcrops
 * - Rough-cut arched opening (width = 1.5x height), near-black #050403 interior with
 *   faint cold #2f5d5a water glow, 9 hanging stalactites (two center fangs),
 *   4 floor stalagmites, low rolling grey mist, dim arch rim light, and whirlpool swirl.
 */
export default function CaveOfWhirlpool({ cavePosition, entrancePosition, whirlpoolTex }) {
  const mats = useMemo(() => getLandmarkMaterials(), []);
  const whirlpoolRef = useRef();
  const mistRefs = useRef([]);
  const reducedMotion = usePrefersReducedMotion();

  // Extruded jagged rocky cliff with rough-cut arched opening
  const cliffGeometry = useMemo(() => {
    const outer = new THREE.Shape();
    outer.moveTo(-1.62, -0.36);
    outer.lineTo(-1.42, 0.54);
    outer.lineTo(-1.02, 1.02);
    outer.lineTo(-0.56, 1.28);
    outer.lineTo(-0.08, 1.44);
    outer.lineTo(0.46, 1.32);
    outer.lineTo(0.98, 1.0);
    outer.lineTo(1.44, 0.56);
    outer.lineTo(1.62, -0.36);
    outer.closePath();

    const archHole = new THREE.Path();
    ROUGH_ARCH_POINTS.forEach(([x, y], idx) => {
      if (idx === 0) archHole.moveTo(x, y);
      else archHole.lineTo(x, y);
    });
    archHole.closePath();
    outer.holes.push(archHole);

    const geom = new THREE.ExtrudeGeometry(outer, {
      depth: 0.72,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.04,
      bevelSegments: 1,
    });
    geom.translate(0, 0, -0.36);
    geom.computeVertexNormals();
    return geom;
  }, []);

  // Recessed arch back-wall matching the exact arch profile (clean #050403 interior, zero protruding bars)
  const backWallGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    ROUGH_ARCH_POINTS.forEach(([x, y], idx) => {
      if (idx === 0) shape.moveTo(x * 0.99, y);
      else shape.lineTo(x * 0.99, y);
    });
    shape.closePath();
    return new THREE.ShapeGeometry(shape);
  }, []);

  // 9 sharp uneven stalactites hanging from the upper arch edge; center two are longest fangs
  const stalactites = useMemo(
    () => [
      { x: -0.44, y: 0.48, r: 0.032, h: 0.13, light: false },
      { x: -0.33, y: 0.60, r: 0.038, h: 0.18, light: true },
      { x: -0.22, y: 0.68, r: 0.034, h: 0.15, light: false },
      { x: -0.09, y: 0.73, r: 0.046, h: 0.29, light: true },  // Left center fang
      { x: 0.01, y: 0.75, r: 0.034, h: 0.17, light: false },
      { x: 0.10, y: 0.72, r: 0.045, h: 0.27, light: true },   // Right center fang
      { x: 0.22, y: 0.67, r: 0.035, h: 0.16, light: false },
      { x: 0.34, y: 0.58, r: 0.038, h: 0.19, light: true },
      { x: 0.45, y: 0.46, r: 0.030, h: 0.12, light: false },
    ],
    []
  );

  // 4 short sharp stalagmites rising from the cave floor just inside the mouth
  const stalagmites = useMemo(
    () => [
      { x: -0.36, z: 0.1, r: 0.042, h: 0.15, light: false },
      { x: -0.18, z: 0.02, r: 0.036, h: 0.12, light: true },
      { x: 0.22, z: 0.06, r: 0.044, h: 0.16, light: false },
      { x: 0.39, z: 0.12, r: 0.038, h: 0.13, light: true },
    ],
    []
  );

  // Moss patches across the cliff top
  const mossPatches = useMemo(
    () => [
      { pos: [-0.88, 1.06, 0.02], scale: [1.35, 0.35, 0.9], r: 0.24 },
      { pos: [-0.32, 1.32, -0.02], scale: [1.45, 0.32, 0.95], r: 0.25 },
      { pos: [0.34, 1.28, 0.03], scale: [1.4, 0.34, 0.9], r: 0.24 },
      { pos: [0.92, 0.98, 0.02], scale: [1.25, 0.35, 0.85], r: 0.22 },
    ],
    []
  );

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();

    if (whirlpoolRef.current) {
      whirlpoolRef.current.rotation.z = -t * 0.65;
    }

    // Low grey mist slowly rolling out of the cave mouth onto the sand
    mistRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const p = ((t * 0.22 + idx * 0.33) % 1 + 1) % 1;
      mesh.position.z = 0.22 + p * 0.56;
      mesh.position.x = (idx - 1) * 0.22 + Math.sin(t * 0.7 + idx) * 0.06;
      const s = 0.75 + p * 0.75;
      mesh.scale.set(s * 1.4, s * 0.9, 1);
      mesh.material.opacity = Math.sin(p * Math.PI) * 0.26;
    });
  });

  return (
    <group name="cave-of-whirlpool">
      <group position={cavePosition}>
        {/* Main grey-brown cliff (#5a4d3c) with rough-cut arched opening */}
        <mesh geometry={cliffGeometry} material={mats.cliffMain} castShadow receiveShadow />
        <mesh geometry={cliffGeometry} scale={[1.015, 1.02, 1.025]} material={mats.inkOutline} />

        {/* Jagged outcrops flanking both sides */}
        <mesh
          position={[-1.18, 0.38, 0.14]}
          rotation={[0.08, 0.3, 0.16]}
          scale={[0.92, 1.25, 0.8]}
          material={mats.cliffRock}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[0.42, 0]} />
        </mesh>
        <mesh
          position={[-0.86, 0.62, 0.24]}
          rotation={[0.2, 0.5, -0.1]}
          scale={[0.65, 0.9, 0.6]}
          material={mats.cliffHighlight}
          castShadow
        >
          <coneGeometry args={[0.24, 0.55, 5]} />
        </mesh>
        <mesh
          position={[1.16, 0.36, 0.12]}
          rotation={[0.05, -0.35, -0.18]}
          scale={[0.95, 1.2, 0.78]}
          material={mats.cliffRock}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[0.4, 0]} />
        </mesh>
        <mesh
          position={[0.88, 0.58, 0.22]}
          rotation={[0.15, -0.4, 0.12]}
          scale={[0.65, 0.88, 0.58]}
          material={mats.cliffHighlight}
          castShadow
        >
          <coneGeometry args={[0.23, 0.52, 5]} />
        </mesh>

        {/* Moss-covered cliff top */}
        {mossPatches.map((m, idx) => (
          <mesh key={`moss-${idx}`} position={m.pos} scale={m.scale} material={mats.cliffMoss} receiveShadow>
            <dodecahedronGeometry args={[m.r, 0]} />
          </mesh>
        ))}

        {/* Sandy base apron */}
        {[-0.86, 0.86].map((sx, idx) => (
          <mesh
            key={`sand-base-${idx}`}
            position={[sx, -0.2, 0.38]}
            scale={[1.45, 0.44, 0.9]}
            material={mats.cliffSand}
            receiveShadow
          >
            <dodecahedronGeometry args={[0.27, 0]} />
          </mesh>
        ))}

        {/* Near-black recessed interior (#050403) + faint cold #2f5d5a water glow deep inside */}
        <mesh position={[0, 0, -0.26]} geometry={backWallGeometry} material={mats.caveInterior} />
        <mesh position={[0, 0.14, -0.24]} scale={[1.1, 0.72, 1]} material={mats.caveGlow}>
          <circleGeometry args={[0.28, 12]} />
        </mesh>
        <pointLight position={[0, 0.18, -0.12]} color="#2f5d5a" intensity={0.6} distance={1.7} />

        {/* Dim rim light on top of the arch so the rough rock edge & fangs read clearly */}
        <pointLight position={[0, 1.24, 0.56]} color="#dfd2b0" intensity={0.62} distance={2.4} />

        {/* 9 long sharp uneven stalactites (two center fangs longest) */}
        {stalactites.map((s, idx) => (
          <mesh
            key={`stalactite-${idx}`}
            position={[s.x, s.y - s.h * 0.44, 0.27]}
            rotation={[Math.PI, idx * 0.65, 0]}
            material={s.light ? mats.cliffHighlight : mats.cliffRock}
            castShadow
          >
            <coneGeometry args={[s.r, s.h, 5]} />
          </mesh>
        ))}

        {/* 4 short sharp stalagmites rising from the cave floor just inside the mouth */}
        {stalagmites.map((g, idx) => (
          <mesh
            key={`stalagmite-${idx}`}
            position={[g.x, -0.18 + g.h * 0.45, g.z]}
            rotation={[0, idx * 0.8, (idx - 1.5) * 0.08]}
            material={g.light ? mats.cliffHighlight : mats.cliffRock}
            castShadow
          >
            <coneGeometry args={[g.r, g.h, 5]} />
          </mesh>
        ))}

        {/* Faint low grey mist rolling out of the cave mouth onto the sand */}
        {[0, 1, 2].map((idx) => (
          <mesh
            key={`cave-mist-${idx}`}
            ref={(el) => {
              mistRefs.current[idx] = el;
            }}
            position={[(idx - 1) * 0.18, -0.15, 0.32 + idx * 0.16]}
            rotation={[-Math.PI / 2, 0, idx * 0.4]}
            material={mats.caveMist}
          >
            <circleGeometry args={[0.26, 10]} />
          </mesh>
        ))}
      </group>

      {/* Slow dark whirlpool swirl in the sea just outside the cave mouth */}
      <mesh
        ref={whirlpoolRef}
        position={entrancePosition}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[0.96, 0.96]} />
        <meshBasicMaterial map={whirlpoolTex} transparent opacity={0.78} depthWrite={false} />
      </mesh>
    </group>
  );
}
