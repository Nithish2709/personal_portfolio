import { useMemo } from 'react';
import * as THREE from 'three';
import { getLandmarkMaterials } from './sharedMaterials';

/**
 * Marker 5: Skull Rock (facing LEFT toward the island's center)
 * - Local +Z is the skull face; rotating Y by -1.42 rad (~ -81 deg) aims the face
 *   left (-X) toward the island interior, puts the back on the right (+X) toward
 *   the sea, and exposes the skull's left face profile to the default camera (+Z).
 */
export default function SkullRock({ position }) {
  const mats = useMemo(() => getLandmarkMaterials(), []);

  // Taller, angular, flat-topped cranium with overhanging brow & prominent cheekbones
  const craniumGeometry = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.42, 14, 10);
    const pos = geom.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Taller than wide angular skull proportions
      y *= 1.3;
      x *= 0.84;
      z *= 0.96;

      // Flatten the crown slightly
      if (y > 0.41) {
        y = 0.41 + (y - 0.41) * 0.35;
      }

      // Angular narrowing at temples & jaw taper
      if (y < 0.08) {
        const t = Math.min(1, (0.08 - y) / 0.62);
        x *= 1 - t * 0.28;
      }

      // Pronounced overhanging brow ridge casting shadow over eye sockets
      if (y > 0.08 && y < 0.23 && z > 0.14) {
        z += 0.085;
        y -= 0.02;
      }

      // Hollow out temples on both sides
      if (Math.abs(x) > 0.24 && y > -0.02 && y < 0.28 && z > -0.05) {
        x *= 0.85;
      }

      // Prominent angular cheekbones jutting beneath the eyes
      if (Math.abs(x) > 0.14 && y > -0.18 && y < -0.02 && z > 0.16) {
        z += 0.055;
        x *= 1.1;
      }

      // Sharp hollow beneath cheekbones
      if (Math.abs(x) > 0.12 && y <= -0.18 && y > -0.34 && z > 0.1) {
        x *= 0.84;
        z -= 0.03;
      }

      pos.setXYZ(i, x, y, z);
    }

    geom.computeVertexNormals();
    return geom;
  }, []);

  // 9 uneven upper teeth (index 2 and 7 intentionally chipped/shorter; small gap at index 5)
  const upperTeeth = useMemo(
    () => [
      { x: -0.135, h: 0.058, w: 0.027, tilt: 0.08 },
      { x: -0.102, h: 0.066, w: 0.028, tilt: 0.03 },
      { x: -0.070, h: 0.038, w: 0.025, tilt: -0.08 }, // chipped
      { x: -0.036, h: 0.072, w: 0.028, tilt: 0.02 },
      { x: -0.004, h: 0.070, w: 0.028, tilt: -0.03 },
      { x: 0.032, h: 0.062, w: 0.026, tilt: 0.06 },
      { x: 0.066, h: 0.042, w: 0.024, tilt: -0.09 },  // chipped
      { x: 0.098, h: 0.065, w: 0.027, tilt: 0.04 },
      { x: 0.130, h: 0.054, w: 0.026, tilt: -0.05 },
    ],
    []
  );

  // 8 uneven lower teeth (with a sinister missing tooth gap near center-left)
  const lowerTeeth = useMemo(
    () => [
      { x: -0.124, h: 0.050, w: 0.025, tilt: -0.06 },
      { x: -0.092, h: 0.058, w: 0.026, tilt: 0.04 },
      { x: -0.028, h: 0.062, w: 0.027, tilt: -0.04 }, // gap before this tooth
      { x: 0.004, h: 0.056, w: 0.026, tilt: 0.05 },
      { x: 0.036, h: 0.040, w: 0.024, tilt: -0.07 },  // chipped
      { x: 0.068, h: 0.060, w: 0.026, tilt: 0.02 },
      { x: 0.098, h: 0.054, w: 0.025, tilt: -0.05 },
      { x: 0.126, h: 0.046, w: 0.024, tilt: 0.08 },
    ],
    []
  );

  return (
    <group position={position} rotation={[0.04, -1.42, 0]} name="skull-rock">
      {/* Tall, dark, weathered rock pillar (#4a3a2c) roughly equal height to the 1.5x skull */}
      <group name="rock-pillar">
        <mesh position={[0, 0.52, -0.02]} material={mats.pillarRock} castShadow receiveShadow>
          <cylinderGeometry args={[0.58, 0.82, 1.32, 8]} />
        </mesh>
        <mesh position={[0, 0.52, -0.02]} scale={1.035} material={mats.inkOutline}>
          <cylinderGeometry args={[0.58, 0.82, 1.32, 8]} />
        </mesh>

        {/* Flat-shaded craggy rock ridges around the pillar */}
        {[
          [-0.54, 0.46, 0.16, 0.19, 1.08, 0.12],
          [0.54, 0.48, 0.12, 0.2, 1.12, -0.14],
          [-0.22, 0.42, 0.52, 0.18, 0.98, 0.06],
          [0.28, 0.44, -0.48, 0.21, 1.04, -0.09],
        ].map(([rx, ry, rz, rad, h, tilt], idx) => (
          <mesh
            key={`pillar-ridge-${idx}`}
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

      {/* 1.5x larger ominous skull atop the pillar */}
      <group position={[0, 1.76, 0.06]} scale={1.48}>
        {/* Angular deformed cranium */}
        <mesh geometry={craniumGeometry} material={mats.bone} castShadow receiveShadow />
        <mesh geometry={craniumGeometry} scale={1.04} material={mats.inkOutline} />

        {/* Dirty temple & cheek hollow shading patches */}
        {[-1, 1].map((side) => (
          <group key={`hollows-${side}`}>
            <mesh
              position={[side * 0.27, 0.12, 0.06]}
              scale={[0.35, 0.85, 0.7]}
              material={mats.boneGrime}
            >
              <dodecahedronGeometry args={[0.12, 0]} />
            </mesh>
            {/* Dark hollow beneath prominent cheekbone */}
            <mesh
              position={[side * 0.19, -0.21, 0.2]}
              rotation={[0.2, side * 0.3, 0]}
              scale={[0.8, 0.65, 0.5]}
              material={mats.eyeSocket}
            >
              <sphereGeometry args={[0.072, 6, 5]} />
            </mesh>
          </group>
        ))}

        {/* Overhanging sharp brow ridge casting shadow over eyes */}
        <mesh
          position={[0, 0.14, 0.34]}
          rotation={[0.18, 0, 0]}
          material={mats.bone}
          castShadow
        >
          <boxGeometry args={[0.46, 0.075, 0.14]} />
        </mesh>

        {/* Upper maxilla & tooth arch */}
        <mesh position={[0, -0.34, 0.19]} material={mats.bone} castShadow receiveShadow>
          <boxGeometry args={[0.31, 0.14, 0.24]} />
        </mesh>

        {/* Flat dark-brown surface fracture lines (#3a2a1a) */}
        <mesh position={[0.19, 0.28, 0.28]} rotation={[0.12, 0.45, -0.4]} material={mats.boneCrack}>
          <boxGeometry args={[0.014, 0.22, 0.014]} />
        </mesh>
        <mesh position={[-0.17, 0.26, 0.29]} rotation={[0.1, -0.4, 0.44]} material={mats.boneCrack}>
          <boxGeometry args={[0.014, 0.2, 0.014]} />
        </mesh>

        {/* Deep, angled near-black eye sockets (#0d0a08), ~30% of cranium width */}
        {[-1, 1].map((side) => (
          <group
            key={`eye-${side}`}
            position={[side * 0.132, 0.03, 0.33]}
            rotation={[0.12, side * 0.16, side * -0.22]}
          >
            {/* Sharp inner brow rim */}
            <mesh scale={[1.18, 1.05, 0.55]} material={mats.boneCrack}>
              <sphereGeometry args={[0.108, 9, 7]} />
            </mesh>
            {/* Deep near-black socket */}
            <mesh position={[0, -0.006, 0.015]} scale={[1.04, 0.92, 0.48]} material={mats.eyeSocket}>
              <sphereGeometry args={[0.098, 9, 7]} />
            </mesh>
          </group>
        ))}

        {/* Inverted-heart nasal cavity (narrow top, sharp ridge between nostrils) */}
        <group position={[0, -0.14, 0.345]}>
          {/* Narrow upper bridge */}
          <mesh position={[0, 0.04, 0]} scale={[0.7, 1.2, 0.55]} material={mats.eyeSocket}>
            <coneGeometry args={[0.038, 0.08, 3]} />
          </mesh>
          {/* Twin dark nostril lobes */}
          <mesh position={[-0.025, -0.022, 0.005]} material={mats.eyeSocket}>
            <sphereGeometry args={[0.026, 6, 6]} />
          </mesh>
          <mesh position={[0.025, -0.022, 0.005]} material={mats.eyeSocket}>
            <sphereGeometry args={[0.026, 6, 6]} />
          </mesh>
          {/* Sharp central nasal ridge between nostrils */}
          <mesh position={[0, -0.01, 0.02]} material={mats.bone}>
            <boxGeometry args={[0.014, 0.085, 0.024]} />
          </mesh>
        </group>

        {/* Dark mouth recess behind open teeth */}
        <mesh position={[0, -0.43, 0.16]} material={mats.eyeSocket}>
          <boxGeometry args={[0.27, 0.17, 0.22]} />
        </mesh>

        {/* 9 separate uneven upper teeth (#e6d7a8) */}
        {upperTeeth.map((tooth, idx) => (
          <mesh
            key={`ut-${idx}`}
            position={[tooth.x, -0.415 - (0.072 - tooth.h) * 0.25, 0.295]}
            rotation={[0, 0, tooth.tilt]}
            material={mats.teeth}
            castShadow
          >
            <boxGeometry args={[tooth.w, tooth.h, 0.026]} />
          </mesh>
        ))}

        {/* Lower jaw opened ~30 degrees (0.52 rad) with grime shadow & gap between teeth */}
        <group position={[0, -0.48, 0.12]} rotation={[0.52, 0, 0]}>
          <mesh position={[0, -0.02, 0.04]} material={mats.boneGrime} castShadow receiveShadow>
            <boxGeometry args={[0.29, 0.095, 0.25]} />
          </mesh>
          <mesh position={[0, -0.02, 0.04]} scale={[1.05, 1.08, 1.05]} material={mats.inkOutline}>
            <boxGeometry args={[0.29, 0.095, 0.25]} />
          </mesh>
          {/* Chin point */}
          <mesh position={[0, -0.045, 0.15]} material={mats.bone} castShadow>
            <boxGeometry args={[0.16, 0.07, 0.06]} />
          </mesh>

          {/* 8 separate uneven lower teeth */}
          {lowerTeeth.map((tooth, idx) => (
            <mesh
              key={`lt-${idx}`}
              position={[tooth.x, 0.052, 0.145]}
              rotation={[0, 0, tooth.tilt]}
              material={mats.teeth}
              castShadow
            >
              <boxGeometry args={[tooth.w, tooth.h, 0.024]} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Small palm tree growing from the pillar's top, behind/to the right of the skull */}
      <group position={[0.04, 1.15, -0.44]} rotation={[0.16, 0.35, -0.18]}>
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
