import { useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { initTreasureIslandScene } from '../3d/IslandScene';

/**
 * Canvas3D - React host component for the Three.js Island Scene.
 */
const Canvas3D = forwardRef(function Canvas3D(
  { onWaypointClick, onWaypointHover, onReady },
  ref
) {
  const containerRef = useRef(null);
  const sceneInstanceRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = initTreasureIslandScene(containerRef.current, {
      onWaypointClick,
      onWaypointHover,
      onReady,
    });

    sceneInstanceRef.current = scene;

    return () => {
      scene.dispose();
      sceneInstanceRef.current = null;
    };
  }, [onWaypointClick, onWaypointHover, onReady]);

  useImperativeHandle(ref, () => ({
    setScrollProgress: (progress) => {
      if (sceneInstanceRef.current) {
        sceneInstanceRef.current.setScrollProgress(progress);
      }
    },
    flyToWaypoint: (wp) => {
      if (sceneInstanceRef.current) {
        sceneInstanceRef.current.flyToWaypoint(wp);
      }
    },
    flyToOverview: () => {
      if (sceneInstanceRef.current) {
        sceneInstanceRef.current.flyToOverview();
      }
    },
  }));

  return (
    <div
      ref={containerRef}
      className="threejs-canvas-host"
      aria-label="3D Interactive Treasure Island Scene"
    />
  );
});

export default Canvas3D;
