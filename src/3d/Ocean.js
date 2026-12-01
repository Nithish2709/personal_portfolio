import * as THREE from 'three';

/**
 * Custom Ocean with Vertex Displacement, Shoreline Foam, Depth Coloring, and Sun Glints.
 */
export function createOcean() {
  const geometry = new THREE.PlaneGeometry(600, 600, 160, 160);
  geometry.rotateX(-Math.PI / 2);

  const uniforms = {
    uTime: { value: 0 },
    uDeepColor: { value: new THREE.Color('#0a2b42') },
    uShallowColor: { value: new THREE.Color('#14b8a6') },
    uFoamColor: { value: new THREE.Color('#e0fdfa') },
    uSunDirection: { value: new THREE.Vector3(0.5, 0.8, 0.3).normalize() },
  };

  const vertexShader = `
    uniform float uTime;
    varying vec3 vWorldPosition;
    varying vec3 vNormal;
    varying float vWaveHeight;
    varying vec2 vUv;

    // Multi-octave wave displacement
    float calculateWave(vec3 pos) {
      float t = uTime * 0.85;
      float wave1 = sin(pos.x * 0.08 + t * 1.2) * cos(pos.z * 0.07 + t * 0.8) * 0.75;
      float wave2 = sin(pos.x * 0.16 - t * 1.5 + pos.z * 0.12) * 0.35;
      float wave3 = cos(pos.z * 0.25 + t * 2.0) * sin(pos.x * 0.2) * 0.18;
      
      // Dampen waves very close to the center island to avoid clipping beach
      float distFromCenter = length(pos.xz);
      float islandDamp = smoothstep(50.0, 120.0, distFromCenter);
      
      return (wave1 + wave2 + wave3) * islandDamp;
    }

    void main() {
      vUv = uv;
      vec3 pos = position;
      float displacement = calculateWave(pos);
      pos.y += displacement;
      vWaveHeight = displacement;

      // Approximate normal from neighboring waves
      float eps = 0.5;
      float dx = calculateWave(vec3(position.x + eps, position.y, position.z)) - displacement;
      float dz = calculateWave(vec3(position.x, position.y, position.z + eps)) - displacement;
      vNormal = normalize(vec3(-dx, eps, -dz));

      vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
      vWorldPosition = worldPosition.xyz;
      gl_Position = projectionMatrix * viewMatrix * worldPosition;
    }
  `;

  const fragmentShader = `
    uniform vec3 uDeepColor;
    uniform vec3 uShallowColor;
    uniform vec3 uFoamColor;
    uniform vec3 uSunDirection;
    varying vec3 vWorldPosition;
    varying vec3 vNormal;
    varying float vWaveHeight;
    varying vec2 vUv;

    void main() {
      vec3 normal = normalize(vNormal);
      vec3 viewDir = normalize(cameraPosition - vWorldPosition);

      // Distance from island center for depth gradient
      float dist = length(vWorldPosition.xz);
      float depthFactor = smoothstep(55.0, 150.0, dist);
      vec3 waterBase = mix(uShallowColor, uDeepColor, depthFactor);

      // Wave crest foam
      float foamFactor = smoothstep(0.45, 0.85, vWaveHeight);
      
      // Coastal shoreline surf foam
      float coastDist = smoothstep(48.0, 75.0, dist);
      float coastSurf = (1.0 - coastDist) * (sin(dist * 0.6 - vWaveHeight * 5.0) * 0.5 + 0.5);
      foamFactor = max(foamFactor, coastSurf * 0.7);

      vec3 color = mix(waterBase, uFoamColor, foamFactor * 0.85);

      // Specular sun sparkle reflection
      vec3 halfVector = normalize(uSunDirection + viewDir);
      float specular = pow(max(dot(normal, halfVector), 0.0), 90.0);
      color += vec3(1.0, 0.95, 0.75) * specular * 0.9;

      // Fresnel rim reflection
      float fresnel = pow(1.0 - max(dot(viewDir, normal), 0.0), 3.0);
      color = mix(color, vec3(0.55, 0.85, 0.95), fresnel * 0.35);

      gl_FragColor = vec4(color, 0.92);
    }
  `;

  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    transparent: true,
    depthWrite: true,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.y = 0;
  mesh.receiveShadow = true;

  return {
    mesh,
    update: (elapsedTime) => {
      uniforms.uTime.value = elapsedTime;
    },
  };
}
