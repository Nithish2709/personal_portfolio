import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import usePrefersReducedMotion from '../utils/usePrefersReducedMotion';

// Polar angle limits converted from degrees (35° to 70°)
const MIN_POLAR = (35 * Math.PI) / 180;
const MAX_POLAR = (70 * Math.PI) / 180;

const INTRO_START_POS = new THREE.Vector3(0.2, 16.5, 14.8);
const DEFAULT_CAMERA_POS = new THREE.Vector3(0.25, 11.4, 10.2);
const DEFAULT_TARGET = new THREE.Vector3(0.2, 0.35, 0.05);
const INTRO_DURATION = 2.5;

/**
 * 3/4 top-down map camera with clamped orbit limits and a smooth 2.5s intro glide
 * from a higher, wider view into the painted perspective.
 */
export default function CameraRig() {
  const { camera } = useThree();
  const controlsRef = useRef();
  const reducedMotion = usePrefersReducedMotion();
  const introState = useRef({ active: !reducedMotion, elapsed: 0 });

  useEffect(() => {
    if (reducedMotion) {
      camera.position.copy(DEFAULT_CAMERA_POS);
      introState.current.active = false;
    } else {
      camera.position.copy(INTRO_START_POS);
      introState.current = { active: true, elapsed: 0 };
    }
    camera.lookAt(DEFAULT_TARGET);
  }, [camera, reducedMotion]);

  useFrame((_, delta) => {
    if (!introState.current.active) return;

    introState.current.elapsed += delta;
    const rawT = Math.min(1, introState.current.elapsed / INTRO_DURATION);
    // Cubic ease-out
    const eased = 1 - Math.pow(1 - rawT, 3);

    camera.position.lerpVectors(INTRO_START_POS, DEFAULT_CAMERA_POS, eased);
    if (controlsRef.current) {
      controlsRef.current.target.copy(DEFAULT_TARGET);
      controlsRef.current.update();
    }

    if (rawT >= 1) {
      introState.current.active = false;
    }
  });

  const handleUserInteract = () => {
    introState.current.active = false;
  };

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={[DEFAULT_TARGET.x, DEFAULT_TARGET.y, DEFAULT_TARGET.z]}
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minPolarAngle={MIN_POLAR}
      maxPolarAngle={MAX_POLAR}
      minAzimuthAngle={-0.45}
      maxAzimuthAngle={0.45}
      minDistance={9}
      maxDistance={21}
      onStart={handleUserInteract}
    />
  );
}
