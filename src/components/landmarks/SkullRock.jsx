import { useMemo } from 'react';
import * as THREE from 'three';
import { getLandmarkMaterials } from './sharedMaterials';

/**
 * Marker 5: Skull Rock
 * Deformed taller-than-wide cranium with angled dark eye sockets, nasal recess,
 * open lower jaw with blocky teeth, dark weathered rock pillar, and a small
 * palm tree on the pillar's right top shoulder.
 */
export default function SkullRock({ position }) {
  const mats = useMemo(() => getLandmarkMaterials(), []);

  // Build deformed cranium (taller than wide, recessed temples, brow & cheekbones)
  const craniumGeometry = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.42, 16, 12);
    const pos = geom.attributes.position;

    for (let i = 0; i < pos.count; i++) {
      let x = pos.getX(i);
      let y = pos.getY(i);
      let z = pos.getZ(i);

      // Taller than wide cranium proportions
      y *= 1.24;
      x *= 0.88;
      z *= 0.96;

      // Narrow slightly toward lower cheeks/maxilla
      if (y < 0) {
        const t = Math.min(1, -y / 0.52);
        x *= 1 - t * 0.24;
        if (z > 0) z *= 1 - t * 0.08;
      }

      // Pronounced brow ridge above the sockets
      if (y > 0.04 && y < 0.2 && z > 0.16) {
        z += 0.045;
      }

      // Slight temple indent on left/right sides
      if (Math.abs(x) > 0.26 && y > -0.1 && y < 0.22 && z > 0) {
        x *= 0.92;
      }

      // Subtle flat-side cranium rockiness
      const facet = Math.sin(x * 9 + y * 7) * Math.cos(z * 8) * 0.014;
      x += facet;
      z += facet * 0.7;

      pos.setXYZ(i, x, y, z);
    }

    geom.computeVertexNormals();
    return geom;
  }, []);

  // Upper & lower tooth offsets
  const upperTeethX = [-0.125, -0.075, -0.025, 0.025, 0.075, 0.125];
  const lowerTeethX = [-0.1, -0.05, 0.0, 0.05, 0.1];

  return (
    <group position={position} rotation={[0.06, -0.45, 0]} name="skull-rock">
      {/* Dark weathered rock pillar (#4a3a2c), flat-shaded with vertical ridges */}
      <group name="rock-pillar">
        <mesh position={[0, 0.44, -0.02]} material={mats.pillarRock} castShadow receiveShadow>
          <cylinderGeometry args={[0.48, 0.62, 0.92, 8]} />
        </mesh>
        <mesh position={[0, 0.44, -0.02]} scale={1.04} material={mats.inkOutline}>
          <cylinderGeometry args={[0.48, 0.62, 0.92, 8]} />
        </mesh>

        {/* Pillar rock ridges */}
        {[
          [-0.42, 0.4, 0.12, 0.14, 0.78, 0.1],
          [0.42, 0.42, 0.08, 0.15, 0.82, -0.12],
          [-0.18, 0.36, 0.4, 0.13, 0.68, 0.05],
          [0.24, 0.38, -0.36, 0.16, 0.72, -0.08],
        ].map(([rx, ry, rz, rad, h, tilt], idx) => (
          <mesh
            key={`ridge-${idx}`}
            position={[rx, ry, rz]}
            rotation={[0, idx * 0.9, tilt]}
            material={mats.pillarRock}
            castShadow
            receiveShadow
          >
            <coneGeometry args={[rad, h, 5]} />
          </mesh>
        ))}
      </group>

      {/* Sculpted skull sitting atop the rock pillar */}
      <group position={[-0.04, 1.32, 0.04]}>
        {/* Deformed taller-than-wide cranium */}
        <mesh geometry={craniumGeometry} material={mats.bone} castShadow receiveShadow />
        <mesh geometry={craniumGeometry} scale={1.045} material={mats.inkOutline} />

        {/* Upper maxilla / tooth arch */}
        <mesh position={[0, -0.34, 0.16]} material={mats.bone} castShadow receiveShadow>
          <boxGeometry args={[0.32, 0.14, 0.24]} />
        </mesh>

        {/* Flat dark-brown surface cracks (#4a3a28) */}
        <mesh position={[-0.16, 0.28, 0.34]} rotation={[0.1, -0.25, 0.42]} material={mats.boneCrack}>
          <boxGeometry args={[0.015, 0.2, 0.012]} />
        </mesh>
        <mesh position={[0.18, 0.22, 0.33]} rotation={[0.1, 0.25, -0.36]} material={mats.boneCrack}>
          <boxGeometry args={[0.014, 0.18, 0.012]} />
        </mesh>

        {/* Two deep, dark, slightly angled eye sockets (#1a1410) with inner shadow */}
        {[-1, 1].map((side) => (
          <group
            key={`eye-${side}`}
            position={[side * 0.135, 0.04, 0.335]}
            rotation={[0.08, side * 0.14, side * -0.18]}
          >
            {/* Inner shadow rim */}
            <mesh scale={[1.15, 1.0, 0.55]} material={mats.boneCrack}>
              <sphereGeometry args={[0.098, 10, 8]} />
            </mesh>
            {/* Deep near-black socket */}
            <mesh position={[0, 0, 0.016]} scale={[1.0, 0.86, 0.45]} material={mats.eyeSocket}>
              <sphereGeometry args={[0.088, 10, 8]} />
            </mesh>
          </group>
        ))}

        {/* Nasal cavity: inverted heart / triangular dark recess */}
        <group position={[0, -0.12, 0.355]}>
          <mesh rotation={[0, 0, 0]} scale={[0.85, 1.1, 0.5]} material={mats.eyeSocket}>
            <coneGeometry args={[0.056, 0.11, 3]} />
          </mesh>
        </group>

        {/* Dark mouth cavity behind the open jaw */}
        <mesh position={[0, -0.42, 0.16]} material={mats.eyeSocket}>
          <boxGeometry args={[0.26, 0.14, 0.2]} />
        </mesh>

        {/* Separate blocky upper teeth (#e8dcc0) */}
        {upperTeethX.map((tx, idx) => (
          <mesh
            key={`ut-${idx}`}
            position={[tx, -0.415, 0.275]}
            material={mats.teeth}
            castShadow
          >
            <boxGeometry args={[0.036, 0.055, 0.032]} />
          </mesh>
        ))}

        {/* Lower jaw (slightly open & tilted down) */}
        <group position={[0, -0.49, 0.14]} rotation={[0.22, 0, 0]}>
          <mesh material={mats.bone} castShadow receiveShadow>
            <boxGeometry args={[0.31, 0.1, 0.24]} />
          </mesh>
          <mesh scale={[1.05, 1.08, 1.05]} material={mats.inkOutline}>
            <boxGeometry args={[0.31, 0.1, 0.24]} />
          </mesh>
          {/* Separate blocky lower teeth */}
          {lowerTeethX.map((tx, idx) => (
            <mesh
              key={`lt-${idx}`}
              position={[tx, 0.068, 0.1]}
              material={mats.teeth}
              castShadow
            >
              <boxGeometry args={[0.034, 0.048, 0.028]} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Small palm tree growing from the pillar's top, to the right of the skull */}
      <group position={[0.42, 0.86, 0.06]} rotation={[0.08, 0.2, -0.22]}>
        <mesh position={[0, 0.22, 0]} material={mats.palmTrunk} castShadow>
          <cylinderGeometry args={[0.028, 0.046, 0.44, 6]} />
        </mesh>
        <mesh position={[0, 0.22, 0]} scale={1.1} material={mats.inkOutline}>
          <cylinderGeometry args={[0.028, 0.046, 0.44, 6]} />
        </mesh>
        {[0, 1, 2, 3, 4].map((leafIdx) => (
          <group
            key={`skull-leaf-${leafIdx}`}
            position={[0, 0.43, 0]}
            rotation={[0.45, (leafIdx * Math.PI * 2) / 5, 0]}
          >
            <mesh
              position={[0, 0, 0.15]}
              scale={[0.3, 0.06, 0.52]}
              material={mats.palmLeaf}
              castShadow
            >
              <dodecahedronGeometry args={[0.28, 0]} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}
