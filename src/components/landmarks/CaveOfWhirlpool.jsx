import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import usePrefersReducedMotion from '../../utils/usePrefersReducedMotion';
import { getLandmarkMaterials } from './sharedMaterials';

/**
 * Marker 7: Cave of Whirlpool
 * Rocky grey-brown cliff (#6b5d4a / #8a7a62) with a real arched opening,
 * pure black interior (#0b0805), 7 hanging stalactites, floor rocks,
 * and a slow entrance water swirl.
 */
export default function CaveOfWhirlpool({ cavePosition, entrancePosition, whirlpoolTex }) {
  const mats = useMemo(() => getLandmarkMaterials(), []);
  const whirlpoolRef = useRef();
  const reducedMotion = usePrefersReducedMotion();

  // Extruded rocky cliff wall with a clean rounded arched opening cut through
  const cliffGeometry = useMemo(() => {
    const outer = new THREE.Shape();
    outer.moveTo(-1.35, -0.05);
    outer.lineTo(-1.22, 0.58);
    outer.lineTo(-0.88, 0.88);
    outer.lineTo(-0.46, 1.05);
    outer.lineTo(0.0, 1.18);
    outer.lineTo(0.48, 1.06);
    outer.lineTo(0.92, 0.84);
    outer.lineTo(1.24, 0.52);
    outer.lineTo(1.36, -0.05);
    outer.closePath();

    // Cut arch opening (~0.76 tall, rounded top, base at ground level y=0)
    const archW = 0.34;
    const archSpringY = 0.42;
    const archHole = new THREE.Path();
    archHole.moveTo(-archW, -0.05);
    archHole.lineTo(-archW, archSpringY);
    archHole.absarc(0, archSpringY, archW, Math.PI, 0, true);
    archHole.lineTo(archW, -0.05);
    archHole.closePath();
    outer.holes.push(archHole);

    const geom = new THREE.ExtrudeGeometry(outer, {
      depth: 0.62,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 1,
      curveSegments: 10,
    });
    // Center extrusion along Z so front face sits cleanly toward camera
    geom.translate(0, 0, -0.31);
    geom.computeVertexNormals();
    return geom;
  }, []);

  // 7 jagged stalactites hanging along the top arch curve
  const stalactites = useMemo(
    () => [
      { x: -0.24, y: 0.57, r: 0.032, h: 0.14 },
      { x: -0.16, y: 0.65, r: 0.038, h: 0.19 },
      { x: -0.08, y: 0.70, r: 0.030, h: 0.12 },
      { x: 0.0, y: 0.72, r: 0.042, h: 0.22 },
      { x: 0.09, y: 0.70, r: 0.034, h: 0.15 },
      { x: 0.17, y: 0.64, r: 0.038, h: 0.18 },
      { x: 0.25, y: 0.56, r: 0.028, h: 0.11 },
    ],
    []
  );

  // Small irregular rocks outside the cave mouth
  const floorRocks = useMemo(
    () => [
      { pos: [-0.46, 0.05, 0.44], size: 0.085, rot: [0.3, 0.8, 0.2], light: false },
      { pos: [-0.34, 0.04, 0.54], size: 0.062, rot: [0.7, 0.2, 0.5], light: true },
      { pos: [0.42, 0.05, 0.46], size: 0.09, rot: [0.2, 1.4, 0.3], light: false },
      { pos: [0.56, 0.04, 0.38], size: 0.065, rot: [0.9, 0.5, 0.1], light: true },
      { pos: [0.28, 0.03, 0.56], size: 0.048, rot: [0.4, 1.1, 0.6], light: false },
    ],
    []
  );

  useFrame(({ clock }) => {
    if (reducedMotion || !whirlpoolRef.current) return;
    whirlpoolRef.current.rotation.z = -clock.getElapsedTime() * 0.65;
  });

  return (
    <group name="cave-of-whirlpool">
      <group position={cavePosition} rotation={[0, 0.05, 0]}>
        {/* Main cliff face with cut arched opening */}
        <mesh geometry={cliffGeometry} material={mats.cliffRock} castShadow receiveShadow />
        <mesh geometry={cliffGeometry} scale={[1.02, 1.03, 1.03]} material={mats.inkOutline} />

        {/* Lighter grey-brown rocky highlight buttresses flanking the cave */}
        <mesh
          position={[-0.78, 0.36, 0.16]}
          rotation={[0.08, 0.2, 0.12]}
          scale={[0.85, 1.1, 0.75]}
          material={mats.cliffHighlight}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[0.38, 0]} />
        </mesh>
        <mesh
          position={[0.76, 0.34, 0.14]}
          rotation={[0.05, -0.3, -0.15]}
          scale={[0.88, 1.05, 0.72]}
          material={mats.cliffHighlight}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[0.36, 0]} />
        </mesh>
        <mesh
          position={[0.04, 0.94, 0.08]}
          rotation={[0.1, 0.4, 0]}
          scale={[1.25, 0.55, 0.7]}
          material={mats.cliffHighlight}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[0.34, 0]} />
        </mesh>

        {/* Pure dark cave interior (#0b0805) inside the arch */}
        <mesh position={[0, 0.34, -0.22]} material={mats.caveInterior}>
          <boxGeometry args={[0.72, 0.78, 0.12]} />
        </mesh>
        <mesh position={[0, 0.34, 0.06]} material={mats.caveInterior}>
          <cylinderGeometry args={[0.33, 0.33, 0.52, 12, 1, true, Math.PI * 0.5, Math.PI]} />
        </mesh>

        {/* 7 jagged stalactites hanging from the top of the arch */}
        {stalactites.map((s, idx) => (
          <mesh
            key={`stalactite-${idx}`}
            position={[s.x, s.y - s.h * 0.42, 0.25]}
            rotation={[Math.PI, idx * 0.7, 0]}
            material={mats.cliffHighlight}
            castShadow
          >
            <coneGeometry args={[s.r, s.h, 5]} />
          </mesh>
        ))}

        {/* Small irregular rocks on the cave floor just outside the opening */}
        {floorRocks.map((rock, idx) => (
          <mesh
            key={`floor-rock-${idx}`}
            position={rock.pos}
            rotation={rock.rot}
            material={rock.light ? mats.cliffHighlight : mats.cliffRock}
            castShadow
            receiveShadow
          >
            <dodecahedronGeometry args={[rock.size, 0]} />
          </mesh>
        ))}
      </group>

      {/* Faint slow swirl of water at the entrance on the sand */}
      <mesh
        ref={whirlpoolRef}
        position={entrancePosition}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[0.92, 0.92]} />
        <meshBasicMaterial map={whirlpoolTex} transparent opacity={0.78} depthWrite={false} />
      </mesh>
    </group>
  );
}
