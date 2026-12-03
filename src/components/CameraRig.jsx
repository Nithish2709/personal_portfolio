import { OrbitControls } from '@react-three/drei';

// Polar angle limits converted from degrees (35° to 70°)
const MIN_POLAR = (35 * Math.PI) / 180;
const MAX_POLAR = (70 * Math.PI) / 180;

/**
 * OrbitControls configured for a 3/4 top-down painted map view.
 * Intro fly-in animation will be added in Step 8.
 */
export default function CameraRig() {
  return (
    <OrbitControls
      makeDefault
      target={[0.25, 0.35, 0.1]}
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minPolarAngle={MIN_POLAR}
      maxPolarAngle={MAX_POLAR}
      minAzimuthAngle={-0.45}
      maxAzimuthAngle={0.45}
      minDistance={9}
      maxDistance={21}
    />
  );
}
