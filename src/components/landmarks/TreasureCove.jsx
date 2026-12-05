import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { getLandmarkMaterials } from './sharedMaterials';

const COIN_COUNT = 96;

/**
 * Marker 8: Treasure Cove Chest and X
 * Open wooden chest (lid propped at ~60 deg), iron bands & corner brackets (#3a3a3a),
 * dull gold lock plate (#b8862b), single InstancedMesh pile of overflowing gold coins,
 * and a flat slightly-tilted red X (#9b1b1b) on the sand beside it.
 */
export default function TreasureCove({ chestPosition, redXPosition }) {
  const mats = useMemo(() => getLandmarkMaterials(), []);
  const coinsRef = useRef();

  // Precompute deterministic coin positions (pile inside chest + overflow onto sand)
  const coinTransforms = useMemo(() => {
    let seed = 7713;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const items = [];
    for (let i = 0; i < COIN_COUNT; i++) {
      let x;
      let y;
      let z;
      if (i < 64) {
        // Mound piled inside and brimming over the chest rim
        const nx = (rand() - 0.5) * 0.4;
        const nz = (rand() - 0.5) * 0.24;
        const mound = Math.max(0, 1 - (nx * nx) / 0.05 - (nz * nz) / 0.02);
        x = nx;
        z = nz;
        y = 0.2 + mound * 0.1 + rand() * 0.03;
      } else if (i < 82) {
        // Overflowing over the front rim
        x = (rand() - 0.5) * 0.34;
        z = 0.14 + rand() * 0.08;
        y = 0.12 + (1 - (z - 0.14) / 0.08) * 0.11 + rand() * 0.02;
      } else {
        // Spilled coins scattered on the sand in front of the chest
        x = (rand() - 0.5) * 0.46;
        z = 0.22 + rand() * 0.2;
        y = 0.012 + rand() * 0.008;
      }

      const tiltX = (rand() - 0.5) * 0.55;
      const tiltZ = (rand() - 0.5) * 0.55;
      const rotY = rand() * Math.PI * 2;
      const scale = 0.85 + rand() * 0.35;
      const shade = rand(); // 0..1 between #d4a017 and #f2c94c
      items.push({ x, y, z, tiltX, tiltZ, rotY, scale, shade });
    }
    return items;
  }, []);

  useEffect(() => {
    if (!coinsRef.current) return;
    const dummy = new THREE.Object3D();
    const colorA = new THREE.Color('#d4a017');
    const colorB = new THREE.Color('#f2c94c');
    const tempCol = new THREE.Color();

    coinTransforms.forEach((c, idx) => {
      dummy.position.set(c.x, c.y, c.z);
      dummy.rotation.set(c.tiltX, c.rotY, c.tiltZ);
      dummy.scale.set(c.scale, 1, c.scale);
      dummy.updateMatrix();
      coinsRef.current.setMatrixAt(idx, dummy.matrix);

      tempCol.lerpColors(colorA, colorB, c.shade);
      coinsRef.current.setColorAt(idx, tempCol);
    });

    coinsRef.current.instanceMatrix.needsUpdate = true;
    if (coinsRef.current.instanceColor) {
      coinsRef.current.instanceColor.needsUpdate = true;
    }
  }, [coinTransforms]);

  return (
    <group name="treasure-cove">
      {/* Open wooden treasure chest */}
      <group position={chestPosition} rotation={[0, 0.35, 0]}>
        {/* Rectangular wooden base (#6b4423 with grain texture) */}
        <mesh position={[0, 0.12, 0]} material={mats.wood} castShadow receiveShadow>
          <boxGeometry args={[0.5, 0.24, 0.32]} />
        </mesh>
        <mesh position={[0, 0.12, 0]} scale={[1.04, 1.05, 1.05]} material={mats.inkOutline}>
          <boxGeometry args={[0.5, 0.24, 0.32]} />
        </mesh>

        {/* Dark grey iron bands & corner brackets (#3a3a3a) */}
        {[-0.14, 0.14].map((bx, i) => (
          <mesh key={`band-${i}`} position={[bx, 0.12, 0]} material={mats.iron} castShadow>
            <boxGeometry args={[0.045, 0.252, 0.334]} />
          </mesh>
        ))}
        {/* Rim trim */}
        <mesh position={[0, 0.23, 0]} material={mats.iron}>
          <boxGeometry args={[0.515, 0.028, 0.335]} />
        </mesh>
        {/* Four corner brackets */}
        {[
          [-0.242, -0.152],
          [0.242, -0.152],
          [-0.242, 0.152],
          [0.242, 0.152],
        ].map(([cx, cz], i) => (
          <mesh key={`corner-${i}`} position={[cx, 0.12, cz]} material={mats.iron}>
            <boxGeometry args={[0.04, 0.255, 0.04]} />
          </mesh>
        ))}

        {/* Front dull gold lock plate (#b8862b) */}
        <mesh position={[0, 0.16, 0.168]} material={mats.dullGold} castShadow>
          <boxGeometry args={[0.075, 0.09, 0.02]} />
        </mesh>
        <mesh position={[0, 0.155, 0.18]} material={mats.eyeSocket}>
          <boxGeometry args={[0.016, 0.036, 0.008]} />
        </mesh>

        {/* Lid hinged at the back top rim, propped open at ~60 degrees */}
        <group position={[0, 0.24, -0.16]} rotation={[-Math.PI / 3, 0, 0]}>
          <mesh position={[0, 0.06, 0.16]} material={mats.wood} castShadow receiveShadow>
            <boxGeometry args={[0.5, 0.12, 0.32]} />
          </mesh>
          <mesh position={[0, 0.06, 0.16]} scale={[1.04, 1.07, 1.05]} material={mats.inkOutline}>
            <boxGeometry args={[0.5, 0.12, 0.32]} />
          </mesh>
          {/* Iron lid straps */}
          {[-0.14, 0.14].map((bx, i) => (
            <mesh key={`lid-band-${i}`} position={[bx, 0.062, 0.16]} material={mats.iron}>
              <boxGeometry args={[0.045, 0.132, 0.332]} />
            </mesh>
          ))}
        </group>

        {/* Single InstancedMesh for overflowing pile of gold coins */}
        <instancedMesh
          ref={coinsRef}
          args={[null, null, COIN_COUNT]}
          material={mats.coinGold}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[0.025, 0.025, 0.009, 8]} />
        </instancedMesh>
      </group>

      {/* Flat red cross (#9b1b1b) on the sand just beside the chest, slightly tilted */}
      <group position={redXPosition} rotation={[-Math.PI / 2, 0, 0.14]}>
        <mesh position={[0, 0, 0.012]} rotation={[0, 0, Math.PI / 4]} material={mats.redX}>
          <boxGeometry args={[0.44, 0.1, 0.022]} />
        </mesh>
        <mesh position={[0, 0, 0.01]} rotation={[0, 0, Math.PI / 4]} scale={[1.05, 1.15, 1]} material={mats.inkOutline}>
          <boxGeometry args={[0.44, 0.1, 0.022]} />
        </mesh>
        <mesh position={[0, 0, 0.012]} rotation={[0, 0, -Math.PI / 4]} material={mats.redX}>
          <boxGeometry args={[0.44, 0.1, 0.022]} />
        </mesh>
        <mesh position={[0, 0, 0.01]} rotation={[0, 0, -Math.PI / 4]} scale={[1.05, 1.15, 1]} material={mats.inkOutline}>
          <boxGeometry args={[0.44, 0.1, 0.022]} />
        </mesh>
      </group>
    </group>
  );
}
