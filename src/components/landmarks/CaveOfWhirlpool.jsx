import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import usePrefersReducedMotion from '../../utils/usePrefersReducedMotion';
import { getLandmarkMaterials } from './sharedMaterials';

/**
 * Marker 7: Cave of Whirlpool (directly south of Hidden Waterfall at refX=336)
 * Warm grey-brown cliff cut into the grassy south slope with moss patches on top,
 * sandy base, arched mouth (width = 1.5x height), pure black #0b0805 interior,
 * 8 jagged stalactite teeth, wet stream ledge onto the sand, and slow entrance swirl.
 */
export default function CaveOfWhirlpool({ cavePosition, entrancePosition, whirlpoolTex }) {
  const mats = useMemo(() => getLandmarkMaterials(), []);
  const whirlpoolRef = useRef();
  const reducedMotion = usePrefersReducedMotion();

  // Extruded rocky cliff wall with arched opening: width (1.08) = 1.5 * height (0.72)
  const cliffGeometry = useMemo(() => {
    const outer = new THREE.Shape();
    outer.moveTo(-1.55, -0.36);
    outer.lineTo(-1.38, 0.56);
    outer.lineTo(-0.98, 0.98);
    outer.lineTo(-0.52, 1.24);
    outer.lineTo(0.0, 1.38);
    outer.lineTo(0.55, 1.22);
    outer.lineTo(1.02, 0.94);
    outer.lineTo(1.42, 0.52);
    outer.lineTo(1.56, -0.36);
    outer.closePath();

    const archHalfW = 0.54; // total width = 1.08
    const archSpringY = 0.18; // total height = 0.18 + 0.54 = 0.72 -> 1.08 / 0.72 = 1.5x
    const archHole = new THREE.Path();
    archHole.moveTo(-archHalfW, -0.36);
    archHole.lineTo(-archHalfW, archSpringY);
    archHole.absarc(0, archSpringY, archHalfW, Math.PI, 0, true);
    archHole.lineTo(archHalfW, -0.36);
    archHole.closePath();
    outer.holes.push(archHole);

    const geom = new THREE.ExtrudeGeometry(outer, {
      depth: 0.72,
      bevelEnabled: true,
      bevelThickness: 0.06,
      bevelSize: 0.05,
      bevelSegments: 1,
      curveSegments: 12,
    });
    geom.translate(0, 0, -0.36);
    geom.computeVertexNormals();
    return geom;
  }, []);

  // 8 jagged, pointed rock teeth hanging along the upper edge of the arch
  const stalactites = useMemo(() => {
    const archR = 0.54;
    const springY = 0.18;
    return [
      { angle: 2.66, r: 0.036, h: 0.12, light: false },
      { angle: 2.38, r: 0.044, h: 0.21, light: true },
      { angle: 2.10, r: 0.034, h: 0.14, light: false },
      { angle: 1.82, r: 0.048, h: 0.24, light: true },
      { angle: 1.54, r: 0.040, h: 0.16, light: false },
      { angle: 1.26, r: 0.046, h: 0.22, light: true },
      { angle: 0.98, r: 0.034, h: 0.13, light: false },
      { angle: 0.66, r: 0.038, h: 0.17, light: true },
    ].map((s) => ({
      ...s,
      x: Math.cos(s.angle) * (archR - 0.04),
      y: springY + Math.sin(s.angle) * (archR - 0.02),
    }));
  }, []);

  // Moss tufts on the upper cliff ridge
  const mossPatches = useMemo(
    () => [
      { pos: [-0.82, 1.02, 0.04], scale: [1.3, 0.35, 0.9], r: 0.22 },
      { pos: [-0.26, 1.28, -0.02], scale: [1.4, 0.32, 0.95], r: 0.24 },
      { pos: [0.34, 1.24, 0.04], scale: [1.35, 0.34, 0.9], r: 0.23 },
      { pos: [0.88, 0.95, 0.02], scale: [1.2, 0.35, 0.85], r: 0.2 },
    ],
    []
  );

  // Small irregular rocks on the cave threshold outside the mouth
  const floorRocks = useMemo(
    () => [
      { pos: [-0.62, -0.06, 0.46], size: 0.09, rot: [0.3, 0.8, 0.2], light: false },
      { pos: [-0.46, -0.1, 0.56], size: 0.068, rot: [0.7, 0.2, 0.5], light: true },
      { pos: [0.58, -0.06, 0.48], size: 0.095, rot: [0.2, 1.4, 0.3], light: false },
      { pos: [0.72, -0.11, 0.4], size: 0.072, rot: [0.9, 0.5, 0.1], light: true },
    ],
    []
  );

  useFrame(({ clock }) => {
    if (reducedMotion || !whirlpoolRef.current) return;
    whirlpoolRef.current.rotation.z = -clock.getElapsedTime() * 0.65;
  });

  return (
    <group name="cave-of-whirlpool">
      <group position={cavePosition}>
        {/* Main warm grey-brown cliff face with cut arched mouth */}
        <mesh geometry={cliffGeometry} material={mats.cliffRock} castShadow receiveShadow />
        <mesh geometry={cliffGeometry} scale={[1.018, 1.025, 1.03]} material={mats.inkOutline} />

        {/* Lighter rock highlight buttresses flanking the cliff */}
        <mesh
          position={[-1.06, 0.36, 0.14]}
          rotation={[0.06, 0.2, 0.12]}
          scale={[0.95, 1.15, 0.78]}
          material={mats.cliffHighlight}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[0.42, 0]} />
        </mesh>
        <mesh
          position={[1.04, 0.34, 0.12]}
          rotation={[0.04, -0.28, -0.14]}
          scale={[0.98, 1.12, 0.76]}
          material={mats.cliffHighlight}
          castShadow
          receiveShadow
        >
          <dodecahedronGeometry args={[0.4, 0]} />
        </mesh>

        {/* Moss patches on top of the cliff */}
        {mossPatches.map((m, idx) => (
          <mesh
            key={`moss-${idx}`}
            position={m.pos}
            scale={m.scale}
            material={mats.cliffMoss}
            receiveShadow
          >
            <dodecahedronGeometry args={[m.r, 0]} />
          </mesh>
        ))}

        {/* Sandy base apron along the southern foot of the cliff */}
        <mesh
          position={[-0.78, -0.2, 0.36]}
          scale={[1.4, 0.45, 0.9]}
          material={mats.cliffSand}
          receiveShadow
        >
          <dodecahedronGeometry args={[0.26, 0]} />
        </mesh>
        <mesh
          position={[0.78, -0.2, 0.36]}
          scale={[1.4, 0.45, 0.9]}
          material={mats.cliffSand}
          receiveShadow
        >
          <dodecahedronGeometry args={[0.26, 0]} />
        </mesh>

        {/* Pure black interior (#0b0805) inside the arch */}
        <mesh position={[0, 0.24, -0.3]} material={mats.caveInterior}>
          <boxGeometry args={[1.18, 0.96, 0.14]} />
        </mesh>
        <mesh position={[0, 0.18, 0.02]} rotation={[Math.PI / 2, 0, 0]} material={mats.caveInterior}>
          <cylinderGeometry args={[0.535, 0.535, 0.66, 14, 1, true, -Math.PI * 0.5, Math.PI]} />
        </mesh>
        {/* Dark cave floor shadow */}
        <mesh position={[0, -0.04, -0.02]} rotation={[-Math.PI / 2, 0, 0]} material={mats.caveInterior}>
          <planeGeometry args={[1.08, 0.68]} />
        </mesh>

        {/* 8 jagged pointed stalactite teeth hanging from the upper arch edge */}
        {stalactites.map((s, idx) => (
          <mesh
            key={`stalactite-${idx}`}
            position={[s.x, s.y - s.h * 0.42, 0.28]}
            rotation={[Math.PI, idx * 0.65, 0]}
            material={s.light ? mats.cliffHighlight : mats.cliffRock}
            castShadow
          >
            <coneGeometry args={[s.r, s.h, 5]} />
          </mesh>
        ))}

        {/* Small stream / wet ledge running out of the cave mouth onto the sand */}
        <mesh
          position={[0, -0.12, 0.36]}
          rotation={[0.42, 0, 0]}
          material={mats.caveStream}
          receiveShadow
        >
          <boxGeometry args={[0.46, 0.04, 0.68]} />
        </mesh>

        {/* Small irregular rocks outside the opening */}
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

      {/* Faint slow swirl of water at the cave entrance on the sand */}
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
