import * as THREE from 'three';
import { WAYPOINTS } from '../constants/waypointData';

/**
 * Animated Marching Dashed 3D Trail & Interactive Waypoint Markers (1-8).
 */
export function createDashedTrailAndMarkers(terrainGetHeight) {
  const group = new THREE.Group();
  const markers = [];

  // 1. Build smooth 3D CatmullRom curve connecting the 8 waypoints
  const points = WAYPOINTS.map((w) => {
    const x = w.position[0];
    const z = w.position[2];
    const y = terrainGetHeight(x, z) + 0.5; // Hug terrain
    return new THREE.Vector3(x, y, z);
  });

  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal', 0.5);
  const samplePoints = curve.getPoints(240);

  // Line geometry with texture-based or dash-based animated marching ants
  const lineGeo = new THREE.BufferGeometry().setFromPoints(samplePoints);

  // Calculate cumulative distance for dash offset animation
  const distances = [0];
  for (let i = 1; i < samplePoints.length; i++) {
    distances.push(distances[i - 1] + samplePoints[i].distanceTo(samplePoints[i - 1]));
  }
  lineGeo.setAttribute('lineDistance', new THREE.Float32BufferAttribute(distances, 1));

  const trailMat = new THREE.LineDashedMaterial({
    color: '#ef4444',
    dashSize: 3.5,
    gapSize: 2.5,
    linewidth: 3,
  });

  const trailLine = new THREE.Line(lineGeo, trailMat);
  trailLine.computeLineDistances();
  group.add(trailLine);

  // 2. Eight Glowing, Bobbing Numbered Waypoint Markers (1 to 8)
  const markerGroup = new THREE.Group();

  WAYPOINTS.forEach((wp) => {
    const mGroup = new THREE.Group();
    mGroup.position.set(wp.position[0], wp.position[1], wp.position[2]);
    mGroup.userData = { waypoint: wp };

    // Outer Glowing Pulsing Ring
    const ringGeo = new THREE.RingGeometry(1.6, 2.2, 16);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#f59e0b',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    mGroup.add(ring);

    // Numbered Brass/Gold Seal Coin
    const coinGeo = new THREE.CylinderGeometry(1.3, 1.3, 0.4, 16);
    const coinMat = new THREE.MeshStandardMaterial({
      color: '#fef08a',
      roughness: 0.3,
      metalness: 0.7,
    });
    const coin = new THREE.Mesh(coinGeo, coinMat);
    coin.position.y = 0.5;
    coin.castShadow = true;
    mGroup.add(coin);

    // Number Canvas Sprite above coin
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#2c1e10';
    ctx.font = 'bold 80px "Cinzel", "Courier New", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(wp.id === 8 ? '✕' : `${wp.id}`, 64, 64);

    const texture = new THREE.CanvasTexture(canvas);
    const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.scale.set(2.4, 2.4, 1.0);
    sprite.position.y = 1.4;
    mGroup.add(sprite);

    // Soft Point Light
    const light = new THREE.PointLight('#fbbf24', 1.4, 10);
    light.position.y = 1.5;
    mGroup.add(light);

    // Interactive Invisible Hitbox for easy clicking/hovering
    const hitGeo = new THREE.SphereGeometry(3.2, 8, 8);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const hitBox = new THREE.Mesh(hitGeo, hitMat);
    hitBox.position.y = 1.0;
    hitBox.userData = { waypoint: wp };
    mGroup.add(hitBox);

    markerGroup.add(mGroup);
    markers.push({
      group: mGroup,
      ring,
      coin,
      light,
      hitBox,
      baseY: wp.position[1],
      id: wp.id,
    });
  });

  group.add(markerGroup);

  return {
    group,
    interactiveMeshes: markers.map((m) => m.hitBox),
    update: (elapsedTime) => {
      // 1. Marching ants dash offset animation
      trailMat.dashOffset = -elapsedTime * 6.5;

      // 2. Gentle bobbing and glowing pulse on markers
      markers.forEach((m, idx) => {
        const bob = Math.sin(elapsedTime * 3.0 + idx * 0.8) * 0.45;
        m.group.position.y = m.baseY + bob;

        const pulse = 1.0 + Math.sin(elapsedTime * 4.0 + idx) * 0.25;
        m.ring.scale.setScalar(pulse);
        m.light.intensity = 1.2 + Math.sin(elapsedTime * 3.5 + idx) * 0.4;
      });
    },
  };
}
