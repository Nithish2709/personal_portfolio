import * as THREE from 'three';

/**
 * Procedural 3D Landmarks for Treasure Island:
 * - Skull Rock with glowing eyes
 * - Waterfall with mist particle system
 * - Pirate Watchtower with waving Jolly Roger flag & brazier smoke
 * - 2 Ships (Wrecked ship on reef & rocking sailing galleon)
 * - Sea Serpent undulating through the eastern waves
 * - Animated Treasure Chest & Pulsing Red X
 * - Cave of Whispers with flickering torchlight
 * - Perched & Flying Parrot on mountain summit
 * - Drifting Clouds & Decorative Iron Anchor
 */
export function createLandmarks() {
  const group = new THREE.Group();
  const updatables = [];

  // -------------------------------------------------------------
  // 1. SKULL ROCK (East Formation, Waypoint #5 at [64, 10, 6])
  // -------------------------------------------------------------
  const skullGroup = new THREE.Group();
  skullGroup.position.set(64, 8, 6);

  const stoneMat = new THREE.MeshStandardMaterial({
    color: '#8c7b68',
    roughness: 0.9,
    metalness: 0.1,
    flatShading: true,
  });

  // Cranium Dome
  const craniumGeo = new THREE.SphereGeometry(7.0, 10, 8);
  craniumGeo.scale(1.0, 1.25, 1.0);
  const cranium = new THREE.Mesh(craniumGeo, stoneMat);
  cranium.position.y = 4.5;
  cranium.castShadow = true;
  skullGroup.add(cranium);

  // Brow ridge & cheekbones
  const browGeo = new THREE.BoxGeometry(9.0, 2.0, 4.0);
  const brow = new THREE.Mesh(browGeo, stoneMat);
  brow.position.set(0, 4.5, 4.5);
  skullGroup.add(brow);

  // Eye Sockets (Deep hollow cavities with glowing mystical embers)
  const eyeMat = new THREE.MeshBasicMaterial({ color: '#000000' });
  const eyeSocketGeo = new THREE.CylinderGeometry(1.6, 1.6, 2.0, 8);
  eyeSocketGeo.rotateX(Math.PI / 2);

  const leftSocket = new THREE.Mesh(eyeSocketGeo, eyeMat);
  leftSocket.position.set(-2.5, 3.8, 5.8);
  const rightSocket = new THREE.Mesh(eyeSocketGeo, eyeMat);
  rightSocket.position.set(2.5, 3.8, 5.8);
  skullGroup.add(leftSocket);
  skullGroup.add(rightSocket);

  // Glowing Eye Embers
  const emberMat = new THREE.MeshBasicMaterial({ color: '#c084fc' });
  const emberGeo = new THREE.SphereGeometry(0.7, 8, 6);
  const leftEmber = new THREE.Mesh(emberGeo, emberMat);
  leftEmber.position.set(-2.5, 3.8, 6.2);
  const rightEmber = new THREE.Mesh(emberGeo, emberMat);
  rightEmber.position.set(2.5, 3.8, 6.2);
  skullGroup.add(leftEmber);
  skullGroup.add(rightEmber);

  const skullLight = new THREE.PointLight('#a855f7', 2.2, 22);
  skullLight.position.set(0, 4.0, 7.0);
  skullGroup.add(skullLight);

  // Toothy Jaw
  const jawGeo = new THREE.BoxGeometry(5.5, 3.0, 3.5);
  const jaw = new THREE.Mesh(jawGeo, stoneMat);
  jaw.position.set(0, 0.8, 4.2);
  skullGroup.add(jaw);

  group.add(skullGroup);

  updatables.push((time) => {
    // Pulsing mystical purple eye glow
    const pulse = 1.5 + Math.sin(time * 3.0) * 0.8;
    skullLight.intensity = pulse;
    const scale = 0.8 + Math.sin(time * 3.0) * 0.2;
    leftEmber.scale.setScalar(scale);
    rightEmber.scale.setScalar(scale);
  });

  // -------------------------------------------------------------
  // 2. HIDDEN WATERFALL & MIST (Center Falls, Waypoint #4 at [-4, 6, 2])
  // -------------------------------------------------------------
  const waterfallGroup = new THREE.Group();
  waterfallGroup.position.set(-4, 0, -2);

  // Cascading water stream from cliff at Y=16 to pool at Y=2
  const fallGeo = new THREE.PlaneGeometry(5.0, 15.0, 8, 20);
  fallGeo.translate(0, 9.5, 0);

  const fallMat = new THREE.MeshStandardMaterial({
    color: '#7dd3fc',
    emissive: '#0284c7',
    emissiveIntensity: 0.35,
    roughness: 0.2,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide,
    flatShading: true,
  });

  const fallMesh = new THREE.Mesh(fallGeo, fallMat);
  fallMesh.position.set(0, 0, 1.2);
  waterfallGroup.add(fallMesh);

  // Foaming splash pool ring at base
  const poolRingGeo = new THREE.RingGeometry(2.0, 6.5, 16);
  poolRingGeo.rotateX(-Math.PI / 2);
  const poolMat = new THREE.MeshBasicMaterial({
    color: '#e0f2fe',
    transparent: true,
    opacity: 0.75,
    side: THREE.DoubleSide,
  });
  const poolMesh = new THREE.Mesh(poolRingGeo, poolMat);
  poolMesh.position.set(0, 2.2, 4.0);
  waterfallGroup.add(poolMesh);

  // Mist particle system at waterfall base
  const mistCount = 45;
  const mistGeo = new THREE.BufferGeometry();
  const mistPositions = new Float32Array(mistCount * 3);
  const mistVelocities = [];

  for (let i = 0; i < mistCount; i++) {
    mistPositions[i * 3] = (Math.random() - 0.5) * 8.0;
    mistPositions[i * 3 + 1] = 2.0 + Math.random() * 4.0;
    mistPositions[i * 3 + 2] = 2.0 + Math.random() * 6.0;

    mistVelocities.push({
      vx: (Math.random() - 0.5) * 0.04,
      vy: 0.03 + Math.random() * 0.05,
      vz: (Math.random() - 0.5) * 0.04,
      originY: 2.0,
      maxY: 6.5 + Math.random() * 3.0,
    });
  }

  mistGeo.setAttribute('position', new THREE.BufferAttribute(mistPositions, 3));
  const mistMat = new THREE.PointsMaterial({
    color: '#f0f9ff',
    size: 2.2,
    transparent: true,
    opacity: 0.55,
  });
  const mistParticles = new THREE.Points(mistGeo, mistMat);
  waterfallGroup.add(mistParticles);

  group.add(waterfallGroup);

  updatables.push((time) => {
    // Animate falling water surface ripple
    const pos = fallGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const py = pos.getY(i);
      const wave = Math.sin(py * 1.5 - time * 9.0) * 0.25;
      pos.setZ(i, wave);
    }
    pos.needsUpdate = true;

    // Animate rising mist particles
    const mPos = mistGeo.attributes.position;
    for (let i = 0; i < mistCount; i++) {
      let y = mPos.getY(i);
      const v = mistVelocities[i];
      y += v.vy;
      let x = mPos.getX(i) + v.vx;
      let z = mPos.getZ(i) + v.vz;

      if (y > v.maxY) {
        y = v.originY;
        x = (Math.random() - 0.5) * 6.0;
        z = 3.0 + (Math.random() - 0.5) * 3.0;
      }

      mPos.setXYZ(i, x, y, z);
    }
    mPos.needsUpdate = true;

    // Lagoon foam pulse
    poolMesh.scale.setScalar(1.0 + Math.sin(time * 3.0) * 0.08);
  });

  // -------------------------------------------------------------
  // 3. PIRATE WATCHTOWER (West Coast, Waypoint #6 at [-54, 14, 34])
  // -------------------------------------------------------------
  const towerGroup = new THREE.Group();
  towerGroup.position.set(-54, 11, 34);

  const timberMat = new THREE.MeshStandardMaterial({
    color: '#452b14',
    roughness: 0.9,
    flatShading: true,
  });

  // 4 Legs
  const legGeo = new THREE.CylinderGeometry(0.35, 0.45, 9.0, 5);
  legGeo.translate(0, 4.5, 0);

  const legPositions = [
    [-2, 0, -2],
    [2, 0, -2],
    [-2, 0, 2],
    [2, 0, 2],
  ];

  legPositions.forEach(([lx, ly, lz]) => {
    const leg = new THREE.Mesh(legGeo, timberMat);
    leg.position.set(lx, ly, lz);
    leg.castShadow = true;
    towerGroup.add(leg);
  });

  // Platform
  const platGeo = new THREE.BoxGeometry(6.0, 0.6, 6.0);
  const platform = new THREE.Mesh(platGeo, timberMat);
  platform.position.y = 8.8;
  platform.castShadow = true;
  towerGroup.add(platform);

  // Roof
  const roofGeo = new THREE.ConeGeometry(4.8, 3.2, 4);
  roofGeo.rotateY(Math.PI / 4);
  const roofMat = new THREE.MeshStandardMaterial({ color: '#785226', roughness: 0.85, flatShading: true });
  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.position.y = 13.0;
  towerGroup.add(roof);

  // Flagpole & Jolly Roger Pirate Flag
  const poleGeo = new THREE.CylinderGeometry(0.12, 0.12, 5.0);
  const pole = new THREE.Mesh(poleGeo, timberMat);
  pole.position.set(0, 15.0, 0);
  towerGroup.add(pole);

  const flagGeo = new THREE.PlaneGeometry(3.2, 1.8, 6, 2);
  flagGeo.translate(1.6, 0, 0);
  const flagMat = new THREE.MeshBasicMaterial({
    color: '#18181b',
    side: THREE.DoubleSide,
  });
  const flagMesh = new THREE.Mesh(flagGeo, flagMat);
  flagMesh.position.set(0, 16.2, 0);
  towerGroup.add(flagMesh);

  // Watchtower Signal Fire / Brazier with warm light and rising smoke
  const brazierLight = new THREE.PointLight('#f59e0b', 1.8, 18);
  brazierLight.position.set(0, 10.5, 0);
  towerGroup.add(brazierLight);

  group.add(towerGroup);

  updatables.push((time) => {
    // Waving flag flutter
    const pos = flagGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      const wave = Math.sin(px * 2.0 - time * 6.0) * (px * 0.15);
      pos.setZ(i, wave);
    }
    pos.needsUpdate = true;

    // Brazier fire flicker
    brazierLight.intensity = 1.6 + Math.sin(time * 8.0) * 0.4 + Math.cos(time * 13.0) * 0.2;
  });

  // -------------------------------------------------------------
  // 4. TWO PIRATE SHIPS (Wrecked Ship on West Reef & Sailing Galleon)
  // -------------------------------------------------------------
  // A) Wrecked Ship on West Reef (Shipwreck Shores #1 at [-75, 1, -12])
  const wreckGroup = new THREE.Group();
  wreckGroup.position.set(-72, 1.2, -12);
  wreckGroup.rotation.set(0.3, 0.4, 0.25); // Tilted on reef

  const hullGeo = new THREE.ConeGeometry(5.0, 14.0, 6);
  hullGeo.rotateZ(Math.PI / 2);
  hullGeo.scale(1.0, 0.45, 0.6);
  const wreckHull = new THREE.Mesh(hullGeo, timberMat);
  wreckHull.castShadow = true;
  wreckGroup.add(wreckHull);

  // Snapped Mast
  const wreckMast = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 8.0), timberMat);
  wreckMast.position.set(-1, 3, 0);
  wreckMast.rotation.z = -0.6;
  wreckGroup.add(wreckMast);

  // Reef rocks breaking the hull
  const reefGeo = new THREE.DodecahedronGeometry(3.5, 0);
  const reefMat = new THREE.MeshStandardMaterial({ color: '#574838', roughness: 0.9, flatShading: true });
  const reef = new THREE.Mesh(reefGeo, reefMat);
  reef.position.set(0, -1, 0);
  wreckGroup.add(reef);

  group.add(wreckGroup);

  // B) Sailing Pirate Galleon (North-East Waters [75, 0, -65])
  const shipGroup = new THREE.Group();
  shipGroup.position.set(75, 0.5, -65);

  const shipHull = new THREE.Mesh(hullGeo, timberMat);
  shipHull.castShadow = true;
  shipGroup.add(shipHull);

  // 3 Masts & White Canvas Sails
  const sailMat = new THREE.MeshStandardMaterial({
    color: '#fafaf9',
    roughness: 0.7,
    side: THREE.DoubleSide,
    flatShading: true,
  });

  [-4, 0, 4].forEach((mx, idx) => {
    const mastHeight = 8 + (idx === 1 ? 2.5 : 0);
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.25, mastHeight), timberMat);
    mast.position.set(mx, mastHeight * 0.5, 0);
    shipGroup.add(mast);

    // Billowing Sail
    const sailGeo = new THREE.PlaneGeometry(3.5, 4.5, 4, 4);
    const sail = new THREE.Mesh(sailGeo, sailMat);
    sail.position.set(mx, mastHeight * 0.55, 0.8);
    sail.rotation.y = Math.PI / 2;
    shipGroup.add(sail);
  });

  group.add(shipGroup);

  updatables.push((time) => {
    // Galleon gentle rocking and bobbing on sea swell
    shipGroup.position.y = 0.5 + Math.sin(time * 1.4) * 0.45;
    shipGroup.rotation.z = Math.sin(time * 1.1) * 0.06;
    shipGroup.rotation.x = Math.cos(time * 1.3) * 0.05;
  });

  // -------------------------------------------------------------
  // 5. SEA SERPENT (Far East Waters [105, 0, 10])
  // -------------------------------------------------------------
  const serpentGroup = new THREE.Group();
  serpentGroup.position.set(105, 0, 10);

  const serpentMat = new THREE.MeshStandardMaterial({
    color: '#15803d',
    roughness: 0.6,
    metalness: 0.15,
    flatShading: true,
  });

  // 4 Body Humps & Head
  const humps = [];
  for (let i = 0; i < 4; i++) {
    const humpGeo = new THREE.TorusGeometry(3.2, 1.2, 6, 8, Math.PI);
    const hump = new THREE.Mesh(humpGeo, serpentMat);
    hump.position.set(0, 0, i * 6.5 - 10);
    serpentGroup.add(hump);
    humps.push(hump);
  }

  // Dragon-like Head
  const headGeo = new THREE.ConeGeometry(2.0, 4.5, 5);
  headGeo.rotateX(-Math.PI / 2.8);
  const head = new THREE.Mesh(headGeo, serpentMat);
  head.position.set(0, 2.5, 14);
  serpentGroup.add(head);

  group.add(serpentGroup);

  updatables.push((time) => {
    // Undulating movement and slow circling along eastern waters
    const t = time * 0.8;
    serpentGroup.position.z = 10 + Math.sin(t * 0.4) * 22;
    serpentGroup.position.x = 105 + Math.cos(t * 0.4) * 8;

    humps.forEach((hump, idx) => {
      hump.position.y = Math.sin(t * 2.0 + idx * 1.2) * 2.2 - 0.5;
    });
    head.position.y = Math.sin(t * 2.0 + 4.5) * 1.8 + 2.0;
  });

  // -------------------------------------------------------------
  // 6. TREASURE COVE: CHEST & RED 'X' (Waypoint #8 at [48, 2.2, 44])
  // -------------------------------------------------------------
  const coveGroup = new THREE.Group();
  coveGroup.position.set(48, 2.2, 44);

  // Large Red 'X' on sand
  const xBarGeo = new THREE.BoxGeometry(6.5, 0.15, 1.2);
  const xMat = new THREE.MeshBasicMaterial({ color: '#dc2626' });

  const xBar1 = new THREE.Mesh(xBarGeo, xMat);
  xBar1.rotation.y = Math.PI / 4;
  const xBar2 = new THREE.Mesh(xBarGeo, xMat);
  xBar2.rotation.y = -Math.PI / 4;

  const redXGroup = new THREE.Group();
  redXGroup.add(xBar1);
  redXGroup.add(xBar2);
  redXGroup.position.set(3.5, 0.1, 0);
  coveGroup.add(redXGroup);

  // Wooden Treasure Chest with Lifting Lid & Gold Glow
  const chestGroup = new THREE.Group();
  chestGroup.position.set(-2.5, 0, 0);

  const chestWoodMat = new THREE.MeshStandardMaterial({ color: '#543210', roughness: 0.8, flatShading: true });
  const chestGoldMat = new THREE.MeshStandardMaterial({ color: '#fbbf24', roughness: 0.3, metalness: 0.8 });

  // Base
  const chestBaseGeo = new THREE.BoxGeometry(3.2, 1.8, 2.2);
  const chestBase = new THREE.Mesh(chestBaseGeo, chestWoodMat);
  chestBase.position.y = 0.9;
  chestBase.castShadow = true;
  chestGroup.add(chestBase);

  // Gold inside
  const goldGeo = new THREE.BoxGeometry(2.8, 0.4, 1.8);
  const gold = new THREE.Mesh(goldGeo, chestGoldMat);
  gold.position.y = 1.7;
  chestGroup.add(gold);

  // Hinged Lid
  const lidGroup = new THREE.Group();
  lidGroup.position.set(0, 1.8, -1.0); // Pivot hinge at back
  const lidGeo = new THREE.CylinderGeometry(1.1, 1.1, 3.2, 6, 1, false, 0, Math.PI);
  lidGeo.rotateZ(Math.PI / 2);
  lidGeo.rotateY(Math.PI / 2);
  const lid = new THREE.Mesh(lidGeo, chestWoodMat);
  lid.position.set(0, 0, 1.0);
  lidGroup.add(lid);
  chestGroup.add(lidGroup);

  // Golden Glow Light
  const chestLight = new THREE.PointLight('#f59e0b', 2.0, 12);
  chestLight.position.set(0, 2.5, 0);
  chestGroup.add(chestLight);

  coveGroup.add(chestGroup);
  group.add(coveGroup);

  updatables.push((time) => {
    // Red X gently pulsing
    const pulseX = 1.0 + Math.sin(time * 3.5) * 0.12;
    redXGroup.scale.set(pulseX, 1.0, pulseX);

    // Treasure chest lid slowly lifting and closing
    const lidAngle = (Math.sin(time * 1.5) * 0.5 + 0.5) * -0.9;
    lidGroup.rotation.x = lidAngle;
    chestLight.intensity = 1.0 + Math.abs(lidAngle) * 3.0;
  });

  // -------------------------------------------------------------
  // 7. CAVE OF WHISPERS (South Coast, Waypoint #7 at [-8, 4.5, 46])
  // -------------------------------------------------------------
  const caveGroup = new THREE.Group();
  caveGroup.position.set(-8, 3.5, 46);

  // Stone Cavern Arch
  const archGeo = new THREE.TorusGeometry(4.5, 2.2, 6, 8, Math.PI);
  const caveArch = new THREE.Mesh(archGeo, stoneMat);
  caveArch.castShadow = true;
  caveGroup.add(caveArch);

  // Dark Cavern Interior
  const darkGeo = new THREE.CircleGeometry(4.2, 8);
  const darkMat = new THREE.MeshBasicMaterial({ color: '#090705' });
  const caveDark = new THREE.Mesh(darkGeo, darkMat);
  caveDark.position.z = -0.5;
  caveGroup.add(caveDark);

  // Flickering Warm Torchlight
  const caveTorch = new THREE.PointLight('#fb923c', 2.0, 16);
  caveTorch.position.set(0, 1.5, 1.0);
  caveGroup.add(caveTorch);

  group.add(caveGroup);

  updatables.push((time) => {
    caveTorch.intensity = 1.8 + Math.sin(time * 9.0) * 0.4 + Math.cos(time * 14.0) * 0.25;
  });

  // -------------------------------------------------------------
  // 8. SCARLET PARROT (Parrot Point Summit, Waypoint #2 at [-8, 28, -42])
  // -------------------------------------------------------------
  const parrotGroup = new THREE.Group();
  parrotGroup.position.set(-8, 28.5, -42);

  const parrotBodyMat = new THREE.MeshStandardMaterial({ color: '#ef4444', roughness: 0.6 });
  const parrotWingMat = new THREE.MeshStandardMaterial({ color: '#2563eb', roughness: 0.5 });
  const parrotBeakMat = new THREE.MeshBasicMaterial({ color: '#fef08a' });

  // Body & Head
  const pBodyGeo = new THREE.ConeGeometry(0.5, 1.6, 5);
  pBodyGeo.rotateX(Math.PI);
  const pBody = new THREE.Mesh(pBodyGeo, parrotBodyMat);
  parrotGroup.add(pBody);

  const pHeadGeo = new THREE.SphereGeometry(0.4, 6, 5);
  const pHead = new THREE.Mesh(pHeadGeo, parrotBodyMat);
  pHead.position.set(0, 0.9, 0.2);
  parrotGroup.add(pHead);

  const pBeakGeo = new THREE.ConeGeometry(0.18, 0.5, 4);
  pBeakGeo.rotateX(Math.PI / 2);
  const pBeak = new THREE.Mesh(pBeakGeo, parrotBeakMat);
  pBeak.position.set(0, 0.8, 0.6);
  parrotGroup.add(pBeak);

  // Left & Right Flapping Wings
  const pWingGeo = new THREE.PlaneGeometry(1.2, 0.8);
  const leftWing = new THREE.Mesh(pWingGeo, parrotWingMat);
  leftWing.position.set(-0.6, 0.4, 0);
  const rightWing = new THREE.Mesh(pWingGeo, parrotWingMat);
  rightWing.position.set(0.6, 0.4, 0);
  parrotGroup.add(leftWing);
  parrotGroup.add(rightWing);

  group.add(parrotGroup);

  const baseParrotPos = new THREE.Vector3(-8, 28.5, -42);
  updatables.push((time) => {
    // Wing flapping
    const flap = Math.sin(time * 12.0) * 0.6;
    leftWing.rotation.z = flap;
    rightWing.rotation.z = -flap;

    // Occasionally fly a small loop around the summit
    const flightCycle = (time * 0.35) % (Math.PI * 2);
    if (Math.sin(time * 0.15) > 0.3) {
      // Flight loop
      const radius = 6.0;
      parrotGroup.position.set(
        baseParrotPos.x + Math.cos(flightCycle * 2) * radius,
        baseParrotPos.y + 2.5 + Math.sin(flightCycle * 4) * 1.5,
        baseParrotPos.z + Math.sin(flightCycle * 2) * radius
      );
      parrotGroup.rotation.y = -flightCycle * 2 + Math.PI / 2;
    } else {
      // Perched resting
      parrotGroup.position.copy(baseParrotPos);
      parrotGroup.rotation.set(0, Math.sin(time * 1.5) * 0.4, 0);
    }
  });

  // -------------------------------------------------------------
  // 9. DRIFTING LOW-POLY CLOUDS IN THE SKY
  // -------------------------------------------------------------
  const cloudCount = 8;
  const clouds = [];
  const cloudMat = new THREE.MeshStandardMaterial({
    color: '#ffffff',
    roughness: 0.9,
    transparent: true,
    opacity: 0.75,
    flatShading: true,
  });

  for (let i = 0; i < cloudCount; i++) {
    const cloud = new THREE.Group();
    // 3 merged spheres per cloud
    for (let j = 0; j < 3; j++) {
      const puff = new THREE.Mesh(new THREE.DodecahedronGeometry(5 + Math.random() * 3, 0), cloudMat);
      puff.position.set((j - 1) * 5, (Math.random() - 0.5) * 2, (Math.random() - 0.5) * 3);
      cloud.add(puff);
    }
    cloud.position.set(
      (Math.random() - 0.5) * 260,
      45 + Math.random() * 20,
      (Math.random() - 0.5) * 220
    );
    group.add(cloud);
    clouds.push(cloud);
  }

  updatables.push(() => {
    clouds.forEach((cloud, idx) => {
      cloud.position.x += 0.05 + idx * 0.01;
      if (cloud.position.x > 180) {
        cloud.position.x = -180;
      }
    });
  });

  return {
    group,
    update: (elapsedTime) => {
      updatables.forEach((fn) => fn(elapsedTime));
    },
  };
}
