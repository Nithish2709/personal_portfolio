import * as THREE from 'three';

/**
 * Procedural Instanced Vegetation (Palm Trees & Jungle Foliage) with wind sway.
 */
export function createVegetation(terrainGetHeight) {
  const group = new THREE.Group();

  // Create single palm tree geometry for instancing
  // Trunk: curved cylinder
  const trunkGeo = new THREE.CylinderGeometry(0.35, 0.6, 6.0, 6);
  trunkGeo.translate(0, 3.0, 0);
  const trunkMat = new THREE.MeshStandardMaterial({
    color: '#654321',
    roughness: 0.9,
    flatShading: true,
  });

  // Crown of palm fronds
  const frondGeo = new THREE.ConeGeometry(3.5, 0.8, 6);
  frondGeo.translate(0, 5.8, 0);
  const frondMat = new THREE.MeshStandardMaterial({
    color: '#347a1c',
    roughness: 0.8,
    flatShading: true,
  });

  // Calculate suitable palm positions around the jungle and coasts
  const treePositions = [];
  const count = 130;
  const dummy = new THREE.Object3D();

  // Exclude clearings (waterfall, skull rock, cave, settlements)
  for (let i = 0; i < count; i++) {
    // Random polar distribution inside island radius
    const angle = Math.random() * Math.PI * 2;
    const r = 15 + Math.random() * 45;
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * (r * 0.75);

    const y = terrainGetHeight(x, z);

    // Palm trees grow between beach level and mid mountain (Y between 2.0 and 15.0)
    if (y >= 2.0 && y <= 15.0) {
      // Check clearings
      const distSkull = Math.hypot(x - 64, z - 6);
      const distFalls = Math.hypot(x - (-4), z - 2);
      const distWatch = Math.hypot(x - (-54), z - 34);
      const distCove = Math.hypot(x - 48, z - 44);

      if (distSkull > 14 && distFalls > 12 && distWatch > 10 && distCove > 10) {
        const scale = 0.75 + Math.random() * 0.55;
        const rotY = Math.random() * Math.PI * 2;
        const tilt = (Math.random() - 0.5) * 0.25;

        treePositions.push({ x, y, z, scale, rotY, tilt });
      }
    }
  }

  const instancedTrunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treePositions.length);
  const instancedFronds = new THREE.InstancedMesh(frondGeo, frondMat, treePositions.length);
  instancedTrunks.castShadow = true;
  instancedFronds.castShadow = true;

  treePositions.forEach((pos, idx) => {
    dummy.position.set(pos.x, pos.y, pos.z);
    dummy.rotation.set(pos.tilt, pos.rotY, pos.tilt);
    dummy.scale.set(pos.scale, pos.scale, pos.scale);
    dummy.updateMatrix();

    instancedTrunks.setMatrixAt(idx, dummy.matrix);
    instancedFronds.setMatrixAt(idx, dummy.matrix);
  });

  instancedTrunks.instanceMatrix.needsUpdate = true;
  instancedFronds.instanceMatrix.needsUpdate = true;

  group.add(instancedTrunks);
  group.add(instancedFronds);

  return {
    group,
    update: (elapsedTime) => {
      // Gentle wind breeze sway
      const wind = Math.sin(elapsedTime * 1.5) * 0.04;
      instancedFronds.rotation.z = wind;
      instancedFronds.rotation.x = Math.cos(elapsedTime * 1.2) * 0.03;
    },
  };
}
