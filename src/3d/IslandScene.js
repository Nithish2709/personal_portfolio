import * as THREE from 'three';
import { createOcean } from './Ocean';
import { createIslandTerrain } from './IslandGeometry';
import { createVegetation } from './Vegetation';
import { createLandmarks } from './Landmarks';
import { createDashedTrailAndMarkers } from './DashedTrail';
import { createCameraController } from './CameraController';

/**
 * Core Three.js Scene Orchestrator for Treasure Island 3D.
 */
export function initTreasureIslandScene(canvasContainer, callbacks = {}) {
  const { onWaypointClick, onWaypointHover, onReady } = callbacks;

  // 1. Renderer Setup
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setSize(canvasContainer.clientWidth, canvasContainer.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2.0));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  canvasContainer.appendChild(renderer.domElement);

  // 2. Scene & Horizon Fog
  const scene = new THREE.Scene();
  // Warm aged-parchment horizon fog matching reference map
  const fogColor = new THREE.Color('#e0cca8');
  scene.fog = new THREE.FogExp2(fogColor, 0.0035);

  // 3. Camera Setup
  const camera = new THREE.PerspectiveCamera(
    45,
    canvasContainer.clientWidth / canvasContainer.clientHeight,
    1.0,
    1000
  );

  // 4. Stylized Lighting: Sunlight + Warm Fill + Ambient
  const hemiLight = new THREE.HemisphereLight('#fef3c7', '#92400e', 0.85);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight('#fffbeb', 1.8);
  sunLight.position.set(90, 140, 60);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.width = 2048;
  sunLight.shadow.mapSize.height = 2048;
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 350;
  const d = 110;
  sunLight.shadow.camera.left = -d;
  sunLight.shadow.camera.right = d;
  sunLight.shadow.camera.top = d;
  sunLight.shadow.camera.bottom = -d;
  sunLight.shadow.bias = -0.0004;
  scene.add(sunLight);

  const warmFillLight = new THREE.DirectionalLight('#f97316', 0.6);
  warmFillLight.position.set(-80, 50, -80);
  scene.add(warmFillLight);

  // 5. Build Procedural World Elements
  const island = createIslandTerrain();
  scene.add(island.mesh);

  const ocean = createOcean();
  scene.add(ocean.mesh);

  const vegetation = createVegetation(island.getHeightAt);
  scene.add(vegetation.group);

  const landmarks = createLandmarks();
  scene.add(landmarks.group);

  const trailAndMarkers = createDashedTrailAndMarkers(island.getHeightAt);
  scene.add(trailAndMarkers.group);

  // 6. Camera Controller
  const cameraController = createCameraController(camera, canvasContainer);

  // 7. Raycasting for Waypoint Hover & Click
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  let hoveredMesh = null;

  function onPointerMove(e) {
    const rect = canvasContainer.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(trailAndMarkers.interactiveMeshes, false);

    if (intersects.length > 0) {
      const hit = intersects[0].object;
      if (hoveredMesh !== hit) {
        hoveredMesh = hit;
        canvasContainer.style.cursor = 'pointer';
        if (onWaypointHover) onWaypointHover(hit.userData.waypoint);
      }
    } else {
      if (hoveredMesh !== null) {
        hoveredMesh = null;
        canvasContainer.style.cursor = 'default';
        if (onWaypointHover) onWaypointHover(null);
      }
    }
  }

  function onClick(e) {
    const rect = canvasContainer.getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(trailAndMarkers.interactiveMeshes, false);

    if (intersects.length > 0) {
      const wp = intersects[0].object.userData.waypoint;
      if (onWaypointClick) onWaypointClick(wp);
      cameraController.flyToWaypoint(wp);
    }
  }

  canvasContainer.addEventListener('pointermove', onPointerMove);
  canvasContainer.addEventListener('click', onClick);

  // 8. Animation & Render Loop
  let isRunning = true;
  let isTabVisible = true;
  const clock = new THREE.Clock();

  function animate() {
    if (!isRunning) return;
    requestAnimationFrame(animate);

    if (!isTabVisible) return; // Pause rendering when tab is hidden

    const elapsedTime = clock.getElapsedTime();

    // Update animations
    ocean.update(elapsedTime);
    vegetation.update(elapsedTime);
    landmarks.update(elapsedTime);
    trailAndMarkers.update(elapsedTime);

    renderer.render(scene, camera);
  }

  animate();

  // Tab Visibility handler (Performance optimization)
  function handleVisibilityChange() {
    isTabVisible = !document.hidden;
  }
  document.addEventListener('visibilitychange', handleVisibilityChange);

  // Resize handler
  function handleResize() {
    if (!canvasContainer) return;
    const w = canvasContainer.clientWidth;
    const h = canvasContainer.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', handleResize);

  if (onReady) onReady();

  return {
    setScrollProgress: (progress) => {
      cameraController.updateScroll(progress);
    },
    flyToWaypoint: (wp) => {
      cameraController.flyToWaypoint(wp);
    },
    flyToOverview: () => {
      cameraController.flyToOverview();
    },
    dispose: () => {
      isRunning = false;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('resize', handleResize);
      canvasContainer.removeEventListener('pointermove', onPointerMove);
      canvasContainer.removeEventListener('click', onClick);
      cameraController.cleanup();

      renderer.dispose();
      if (renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
    },
  };
}
