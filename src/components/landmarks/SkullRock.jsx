import { useMemo } from 'react';
import * as THREE from 'three';
import { getLandmarkMaterials } from './sharedMaterials';

/**
 * Marker 5: Skull Rock (facing LEFT toward the island's center)
 * - Deformed angular cranium with flattened crown, widened temples, overhanging brow,
 *   downward-angled eye sockets (#0d0a08), inverted-heart nasal cavity with sharp ridge,
 *   prominent cheekbones with dark hollows, 35-deg open jaw, and 10 upper / 9 lower teeth.
 * - Sits atop a tall weathered #4a3a2c rock stack with rough ridges & seaward palm.
 */
export default function SkullRock({ position }) {
  const mats = useMemo(() => getLandmarkMaterials(), []);

  // Taller, angular cranium with flattened top, widened temples, overhanging brow & cheekbones
  const craniumGeometry = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.42, 16, 12);
    const pos = geom.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Taller than wide skull proportions
      y *= 1.36;
      x *= 0.85;
      z *= 0.96;

      // Flatten the crown slightly
      if (y > 0.4) {
        y = 0.4 + (y - 0.4) * 0.32;
      }

      // Widen the temples on upper cranium
      if (y > 0.1 && y < 0.38) {
        const templeBand = Math.sin(((y - 0.1) / 0.28) * Math.PI);
        x *= 1 + templeBand * 0.14;
      }

      // Taper toward lower face/maxilla
      if (y < 0.06) {
        const t = Math.min(1, (0.06 - y) / 0.64);
        x *= 1 - t * 0.3;
      }

      // Heavy overhanging brow ridge casting shadow over eyes
      if (y > 0.08 && y < 0.22 && z > 0.12) {
        z += 0.105;
        y -= 0.025;
      }

      // Prominent angular cheekbones beneath eye sockets
      if (Math.abs(x) > 0.13 && y > -0.18 && y < -0.02 && z > 0.16) {
        z += 0.065;
        x *= 1.12;
      }

      // Dark hollows carved beneath cheekbones
      if (Math.abs(x) > 0.11 && y <= -0.18 && y > -0.36 && z > 0.08) {
        x *= 0.8;
        z -= 0.045;
      }

      pos.setXYZ(i, x, y, z);
    }

    geom.computeVertexNormals();
    return geom;
  }, []);

  // 10 uneven upper teeth (#e6d7a8) with chipped variations
  const upperTeeth = useMemo(
    () => [
      { x: -0.142, h: 0.056, w: 0.024, tilt: 0.08 },
      { x: -0.112, h: 0.066, w: 0.025, tilt: 0.04 },
      { x: -0.082, h: 0.040, w: 0.023, tilt: -0.08 }, // chipped
      { x: -0.052, h: 0.072, w: 0.025, tilt: 0.02 },
      { x: -0.020, h: 0.074, w: 0.025, tilt: -0.02 },
      { x: 0.012, h: 0.068, w: 0.024, tilt: 0.05 },
      { x: 0.044, h: 0.038, w: 0.022, tilt: -0.10 },  // chipped
      { x: 0.074, h: 0.070, w: 0.025, tilt: 0.03 },
      { x: 0.106, h: 0.062, w: 0.024, tilt: -0.04 },
      { x: 0.136, h: 0.052, w: 0.023, tilt: 0.07 },
    ],
    []
  );

  // 9 uneven lower teeth (#e6d7a8) with a missing-tooth gap
  const lowerTeeth = useMemo(
    () => [
      { x: -0.132, h: 0.048, w: 0.023, tilt: -0.06 },
      { x: -0.102, h: 0.058, w: 0.024, tilt: 0.04 },
      { x: -0.042, h: 0.064, w: 0.025, tilt: -0.04 }, // missing tooth gap before this
      { x: -0.012, h: 0.058, w: 0.024, tilt: 0.05 },
      { x: 0.018, h: 0.040, w: 0.022, tilt: -0.07 },  // chipped
      { x: 0.048, h: 0.062, w: 0.024, tilt: 0.02 },
      { x: 0.078, h: 0.056, w: 0.024, tilt: -0.05 },
      { x: 0.108, h: 0.044, w: 0.022, tilt: 0.07 },
      { x: 0.134, h: 0.050, w: 0.023, tilt: -0.06 },
    ],
    []
  );

  return (
    <group position={position} rotation={[0.04, -1.42, 0]} name="skull-rock">
      {/* Tall dark weathered rock stack (#4a3a2c) with rough ridges */}
      <group name="rock-stack">
        <mesh position={[0, 0.56, -0.02]} material={mats.pillarRock} castShadow receiveShadow>
          <cylinderGeometry args={[0.6, 0.88, 1.48, 8]} />
        </mesh>
        <mesh position={[0, 0.56, -0.02]} scale={1.035} material={mats.inkOutline}>
          <cylinderGeometry args={[0.6, 0.88, 1.48, 8]} />
        </mesh>

        {[
          [-0.58, 0.5, 0.18, 0.21, 1.18, 0.12],
          [0.58, 0.52, 0.14, 0.22, 1.22, -0.14],
          [-0.24, 0.46, 0.56, 0.2, 1.08, 0.06],
          [0.3, 0.48, -0.52, 0.23, 1.14, -0.09],
        ].map(([rx, ry, rz, rad, h, tilt], idx) => (
          <mesh
            key={`stack-ridge-${idx}`}
            position={[rx, ry, rz]}
            rotation={[0, idx * 0.95, tilt]}
            material={mats.pillarRock}
            castShadow
            receiveShadow
          >
            <coneGeometry args={[rad, h, 5]} />
          </mesh>
        ))}
      </group>

      {/* ~1.5x larger ominous skull atop the rock stack */}
      <group position={[0, 1.94, 0.06]} scale={1.64}>
        {/* Angular deformed cranium */}
        <mesh geometry={craniumGeometry} material={mats.bone} castShadow receiveShadow />
        <mesh geometry={craniumGeometry} scale={1.04} material={mats.inkOutline} />

        {/* Temple & jaw stains + dark hollows under prominent cheekbones */}
        {[-1, 1].map((side) => (
          <group key={`hollows-${side}`}>
            <mesh
              position={[side * 0.29, 0.14, 0.05]}
              scale={[0.38, 0.9, 0.72]}
              material={mats.boneGrime}
            >
              <dodecahedronGeometry args={[0.12, 0]} />
            </mesh>
            <mesh
              position={[side * 0.195, -0.22, 0.21]}
              rotation={[0.22, side * 0.32, 0]}
              scale={[0.85, 0.65, 0.52]}
              material={mats.eyeSocket}
            >
              <sphereGeometry args={[0.076, 6, 5]} />
            </mesh>
          </group>
        ))}

        {/* Overhanging brow ridge casting deep shadow over eye sockets */}
        <mesh
          position={[0, 0.145, 0.355]}
          rotation={[0.24, 0, 0]}
          material={mats.bone}
          castShadow
        >
          <boxGeometry args={[0.48, 0.075, 0.15]} />
        </mesh>

        {/* Upper maxilla & tooth arch */}
        <mesh position={[0, -0.34, 0.19]} material={mats.bone} castShadow receiveShadow>
          <boxGeometry args={[0.32, 0.14, 0.24]} />
        </mesh>

        {/* Dark surface cracks (#3a2a1a) */}
        <mesh position={[0.21, 0.28, 0.27]} rotation={[0.12, 0.45, -0.4]} material={mats.boneCrack}>
          <boxGeometry args={[0.014, 0.24, 0.014]} />
        </mesh>
        <mesh position={[-0.19, 0.26, 0.28]} rotation={[0.1, -0.4, 0.44]} material={mats.boneCrack}>
          <boxGeometry args={[0.014, 0.22, 0.014]} />
        </mesh>

        {/* Large deep eye sockets (#0d0a08) angled downward toward the nose */}
        {[-1, 1].map((side) => (
          <group
            key={`eye-${side}`}
            position={[side * 0.135, 0.025, 0.335]}
            rotation={[0.16, side * 0.16, side * 0.24]}
          >
            {/* Sharp inner brow-side edge */}
            <mesh position={[0, 0.015, 0]} scale={[1.22, 1.0, 0.56]} material={mats.boneCrack}>
              <sphereGeometry args={[0.106, 9, 7]} />
            </mesh>
            {/* Deep near-black socket */}
            <mesh position={[0, -0.006, 0.016]} scale={[1.08, 0.88, 0.48]} material={mats.eyeSocket}>
              <sphereGeometry args={[0.098, 9, 7]} />
            </mesh>
          </group>
        ))}

        {/* Inverted-heart nasal cavity with sharp central ridge */}
        <group position={[0, -0.14, 0.35]}>
          <mesh position={[0, 0.042, 0]} scale={[0.72, 1.25, 0.55]} material={mats.eyeSocket}>
            <coneGeometry args={[0.04, 0.085, 3]} />
          </mesh>
          <mesh position={[-0.026, -0.024, 0.006]} material={mats.eyeSocket}>
            <sphereGeometry args={[0.028, 6, 6]} />
          </mesh>
          <mesh position={[0.026, -0.024, 0.006]} material={mats.eyeSocket}>
            <sphereGeometry args={[0.028, 6, 6]} />
          </mesh>
          <mesh position={[0, -0.01, 0.022]} material={mats.bone}>
            <boxGeometry args={[0.014, 0.088, 0.025]} />
          </mesh>
        </group>

        {/* Dark mouth cavity behind open teeth */}
        <mesh position={[0, -0.44, 0.16]} material={mats.eyeSocket}>
          <boxGeometry args={[0.28, 0.2, 0.23]} />
        </mesh>

        {/* 10 separate uneven upper teeth */}
        {upperTeeth.map((tooth, idx) => (
          <mesh
            key={`ut-${idx}`}
            position={[tooth.x, -0.415 - (0.074 - tooth.h) * 0.25, 0.3]}
            rotation={[0, 0, tooth.tilt]}
            material={mats.teeth}
            castShadow
          >
            <boxGeometry args={[tooth.w, tooth.h, 0.026]} />
          </mesh>
        ))}

        {/* Lower jaw dropped open ~35 degrees (0.61 rad) */}
        <group position={[0, -0.49, 0.11]} rotation={[0.61, 0, 0]}>
          <mesh position={[0, -0.022, 0.04]} material={mats.boneGrime} castShadow receiveShadow>
            <boxGeometry args={[0.3, 0.1, 0.26]} />
          </mesh>
          <mesh position={[0, -0.022, 0.04]} scale={[1.05, 1.08, 1.05]} material={mats.inkOutline}>
            <boxGeometry args={[0.3, 0.1, 0.26]} />
          </mesh>
          <mesh position={[0, -0.05, 0.155]} material={mats.bone} castShadow>
            <boxGeometry args={[0.165, 0.075, 0.065]} />
          </mesh>

          {/* 9 separate uneven lower teeth */}
          {lowerTeeth.map((tooth, idx) => (
            <mesh
              key={`lt-${idx}`}
              position={[tooth.x, 0.052, 0.15]}
              rotation={[0, 0, tooth.tilt]}
              material={mats.teeth}
              castShadow
            >
              <boxGeometry args={[tooth.w, tooth.h, 0.024]} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Small palm tree growing from the pillar's top, seaward side (right of skull) */}
      <group position={[0.04, 1.24, -0.48]} rotation={[0.16, 0.35, -0.18]}>
        <mesh position={[0, 0.26, 0]} material={mats.palmTrunk} castShadow>
          <cylinderGeometry args={[0.032, 0.052, 0.52, 6]} />
        </mesh>
        <mesh position={[0, 0.26, 0]} scale={1.1} material={mats.inkOutline}>
          <cylinderGeometry args={[0.032, 0.052, 0.52, 6]} />
        </mesh>
        {[0, 1, 2, 3, 4].map((leafIdx) => (
          <group
            key={`skull-leaf-${leafIdx}`}
            position={[0, 0.51, 0]}
            rotation={[0.45, (leafIdx * Math.PI * 2) / 5, 0]}
          >
            <mesh
              position={[0, 0, 0.17]}
              scale={[0.32, 0.06, 0.55]}
              material={mats.palmLeaf}
              castShadow
            >
              <dodecahedronGeometry args={[0.3, 0]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
