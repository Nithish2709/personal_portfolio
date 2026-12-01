import * as THREE from 'three';
import gsap from 'gsap';

/**
 * CameraController - Manages GSAP scroll-driven curved camera flight,
 * fly-to waypoint transitions, and interactive view limits.
 */
export function createCameraController(camera, domElement) {
  // Key positions for the scroll-driven camera journey
  const scrollFlightPoints = [
    // 0: High Overhead Map View (matching reference illustration)
    { pos: new THREE.Vector3(0, 115, 88), target: new THREE.Vector3(0, 8, -5) },
    // 1: Sweeping down towards Shipwreck Shores (West reef)
    { pos: new THREE.Vector3(-85, 22, 10), target: new THREE.Vector3(-62, 3, -12) },
    // 2: Climbing to Parrot Point (Volcanic Summit)
    { pos: new THREE.Vector3(-25, 42, -16), target: new THREE.Vector3(-8, 28, -42) },
    // 3: Sweeping across Jungle Pass towards Hidden Waterfall
    { pos: new THREE.Vector3(-5, 18, 28), target: new THREE.Vector3(-4, 7, 2) },
    // 4: Circling around to eastern sea by Skull Rock
    { pos: new THREE.Vector3(92, 24, 25), target: new THREE.Vector3(64, 10, 6) },
    // 5: Low flight along southern coast towards Pirate's Lookout & Cave
    { pos: new THREE.Vector3(-65, 24, 52), target: new THREE.Vector3(-54, 14, 34) },
    // 6: Gliding into Treasure Cove (South-East Beach with the chest & Red X)
    { pos: new THREE.Vector3(68, 16, 68), target: new THREE.Vector3(48, 3, 44) },
  ];

  const cameraCurve = new THREE.CatmullRomCurve3(scrollFlightPoints.map((p) => p.pos));
  const targetCurve = new THREE.CatmullRomCurve3(scrollFlightPoints.map((p) => p.target));

  const currentTarget = new THREE.Vector3().copy(scrollFlightPoints[0].target);
  let isFlyingToWaypoint = false;
  let flyTween = null;

  // Set initial camera view
  camera.position.copy(scrollFlightPoints[0].pos);
  camera.lookAt(currentTarget);

  // Manual subtle drag/orbit rotation in hero section
  let isDragging = false;
  let previousMousePos = { x: 0, y: 0 };
  const dragRotation = { x: 0, y: 0 };

  function onMouseDown(e) {
    if (window.scrollY > 150 || isFlyingToWaypoint) return;
    isDragging = true;
    previousMousePos = { x: e.clientX, y: e.clientY };
  }

  function onMouseMove(e) {
    if (!isDragging || window.scrollY > 150 || isFlyingToWaypoint) return;
    const deltaX = e.clientX - previousMousePos.x;
    const deltaY = e.clientY - previousMousePos.y;

    dragRotation.y += deltaX * 0.002;
    dragRotation.x = Math.max(-0.25, Math.min(0.25, dragRotation.x + deltaY * 0.002));

    previousMousePos = { x: e.clientX, y: e.clientY };
  }

  function onMouseUp() {
    isDragging = false;
  }

  domElement.addEventListener('mousedown', onMouseDown);
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);

  return {
    updateScroll: (progress) => {
      if (isFlyingToWaypoint) return;

      // Clamp progress between 0 and 1
      const p = Math.max(0, Math.min(1, progress));
      const targetPos = cameraCurve.getPoint(p);
      const targetLook = targetCurve.getPoint(p);

      // In hero section (p < 0.15), add subtle interactive drag rotation
      if (p < 0.15) {
        targetPos.x += Math.sin(dragRotation.y) * 20;
        targetPos.z += (Math.cos(dragRotation.y) - 1) * 20;
        targetPos.y += dragRotation.x * 20;
      }

      camera.position.lerp(targetPos, 0.08);
      currentTarget.lerp(targetLook, 0.08);
      camera.lookAt(currentTarget);
    },

    flyToWaypoint: (wp, onComplete) => {
      isFlyingToWaypoint = true;
      if (flyTween) flyTween.kill();

      const endCamPos = new THREE.Vector3(...wp.cameraOffset);
      const endTarget = new THREE.Vector3(...wp.lookAt);

      const animData = {
        cx: camera.position.x,
        cy: camera.position.y,
        cz: camera.position.z,
        tx: currentTarget.x,
        ty: currentTarget.y,
        tz: currentTarget.z,
      };

      flyTween = gsap.to(animData, {
        cx: endCamPos.x,
        cy: endCamPos.y,
        cz: endCamPos.z,
        tx: endTarget.x,
        ty: endTarget.y,
        tz: endTarget.z,
        duration: 1.8,
        ease: 'power3.inOut',
        onUpdate: () => {
          camera.position.set(animData.cx, animData.cy, animData.cz);
          currentTarget.set(animData.tx, animData.ty, animData.tz);
          camera.lookAt(currentTarget);
        },
        onComplete: () => {
          if (onComplete) onComplete();
        },
      });
    },

    flyToOverview: (onComplete) => {
      if (flyTween) flyTween.kill();

      const endCamPos = scrollFlightPoints[0].pos;
      const endTarget = scrollFlightPoints[0].target;

      const animData = {
        cx: camera.position.x,
        cy: camera.position.y,
        cz: camera.position.z,
        tx: currentTarget.x,
        ty: currentTarget.y,
        tz: currentTarget.z,
      };

      flyTween = gsap.to(animData, {
        cx: endCamPos.x,
        cy: endCamPos.y,
        cz: endCamPos.z,
        tx: endTarget.x,
        ty: endTarget.y,
        tz: endTarget.z,
        duration: 1.6,
        ease: 'power3.inOut',
        onUpdate: () => {
          camera.position.set(animData.cx, animData.cy, animData.cz);
          currentTarget.set(animData.tx, animData.ty, animData.tz);
          camera.lookAt(currentTarget);
        },
        onComplete: () => {
          isFlyingToWaypoint = false;
          if (onComplete) onComplete();
        },
      });
    },

    cleanup: () => {
      domElement.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      if (flyTween) flyTween.kill();
    },
  };
}
