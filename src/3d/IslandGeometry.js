import * as THREE from 'three';

/**
 * Procedural Island Terrain Geometry matching the Treasure Island reference map.
 * Generates an oval landmass with beaches, central volcanic mountain peak,
 * waterfall gorge, jungle plateau, and coastal bays.
 */
export function createIslandTerrain() {
  const width = 190;
  const depth = 150;
  const segmentsX = 140;
  const segmentsZ = 120;

  const geometry = new THREE.PlaneGeometry(width, depth, segmentsX, segmentsZ);
  geometry.rotateX(-Math.PI / 2);

  const posAttr = geometry.attributes.position;
  const colors = [];

  const sandColor = new THREE.Color('#d4a373');
  const jungleColor = new THREE.Color('#3b6c23');
  const mountainRockColor = new THREE.Color('#66523d');
  const snowTopColor = new THREE.Color('#e2d8c3');

  // Height function based on map features
  function getTerrainHeight(x, z) {
    // Normalized island oval boundary
    // Oval centered at (0, 0), radiusX ~ 75, radiusZ ~ 55
    const nx = x / 74.0;
    const nz = (z - 5.0) / 54.0;
    const distSq = nx * nx + nz * nz;

    if (distSq > 1.25) {
      return -6.0; // Under water ocean bed
    }

    // Island base falloff (beaches rise from water at Y=0 up to Y=2.5)
    let h = (1.0 - distSq) * 4.0;
    if (h < 0) return h * 1.5;

    // 1. Tall Volcanic Mountain Peak in North/North-West (Parrot Point #2)
    // Centered around (-8, -42)
    const mtnDist = Math.hypot(x - (-8), z - (-42));
    if (mtnDist < 35.0) {
      const mtnFactor = Math.cos((mtnDist / 35.0) * (Math.PI / 2));
      const peakHeight = Math.pow(mtnFactor, 1.8) * 26.0;
      h += peakHeight;
    }

    // Secondary northern ridge
    const ridgeDist = Math.hypot(x - 25, z - (-28));
    if (ridgeDist < 28.0) {
      const ridgeFactor = Math.cos((ridgeDist / 28.0) * (Math.PI / 2));
      h += Math.pow(ridgeFactor, 2.0) * 12.0;
    }

    // 2. Waterfall Cliff Face & Cut (Hidden Waterfall #4)
    // Cliff at (-4, -6), dropping to lagoon at (-4, 2)
    const cliffDist = Math.hypot(x - (-4), z - (-6));
    if (cliffDist < 16.0) {
      h += (1.0 - cliffDist / 16.0) * 10.0;
    }
    // Lagoon pool depression
    const poolDist = Math.hypot(x - (-4), z - 3);
    if (poolDist < 10.0) {
      h -= (1.0 - poolDist / 10.0) * 3.5;
    }

    // 3. West Promontory / Lookout Plateau (Pirate's Lookout #6)
    // Elevated table cliff around (-54, 34)
    const lookoutDist = Math.hypot(x - (-54), z - 34);
    if (lookoutDist < 20.0) {
      h += (1.0 - lookoutDist / 20.0) * 9.0;
    }

    // 4. East Promontory for Skull Rock (#5)
    // Elevated cliff around (64, 6)
    const skullDist = Math.hypot(x - 64, z - 6);
    if (skullDist < 22.0) {
      h += (1.0 - skullDist / 22.0) * 6.5;
    }

    // 5. South-East Sheltered Cove (Treasure Cove #8)
    // Sandy flat beach around (48, 44)
    const coveDist = Math.hypot(x - 48, z - 44);
    if (coveDist < 24.0) {
      // Flatten into sandy beach
      h = Math.min(h, 2.5 + Math.sin(coveDist * 0.3) * 0.5);
    }

    // Natural procedural noise variation
    const noise = (Math.sin(x * 0.12) * Math.cos(z * 0.14) +
                   Math.sin(x * 0.28 + z * 0.22) * 0.5) * 1.5;
    h += noise;

    return Math.max(h, -6.0);
  }

  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const y = getTerrainHeight(x, z);
    posAttr.setY(i, y);

    // Painterly vertex coloring based on height and slope
    if (y < 1.8) {
      // Sandy beach
      colors.push(sandColor.r, sandColor.g, sandColor.b);
    } else if (y < 13.0) {
      // Lush tropical jungle / grass
      const t = (y - 1.8) / 11.2;
      const c = sandColor.clone().lerp(jungleColor, t * 1.2);
      colors.push(c.r, c.g, c.b);
    } else if (y < 22.0) {
      // Mountain rock slopes
      const t = (y - 13.0) / 9.0;
      const c = jungleColor.clone().lerp(mountainRockColor, t);
      colors.push(c.r, c.g, c.b);
    } else {
      // High rocky volcanic crags
      const t = Math.min((y - 22.0) / 6.0, 1.0);
      const c = mountainRockColor.clone().lerp(snowTopColor, t * 0.5);
      colors.push(c.r, c.g, c.b);
    }
  }

  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.computeVertexNormals();

  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.85,
    metalness: 0.05,
    flatShading: true, // Stylized painterly low-poly map feel
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  mesh.castShadow = true;

  return {
    mesh,
    getHeightAt: getTerrainHeight,
  };
}
