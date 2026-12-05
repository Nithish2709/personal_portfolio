import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import {
  getMarkerAnchorRef,
  getTerrainHeightAtRef,
  refToWorld,
} from '../utils/islandTerrain';
import usePrefersReducedMotion from '../utils/usePrefersReducedMotion';

/**
 * Renders the 8 clickable numbered markers anchored directly onto each 3D landmark.
 * Keeps accessible focusable <button> targets (minimum 44px) and gentle bobbing.
 */
export default function Markers({ markers, selectedId, onSelectMarker }) {
  const reducedMotion = usePrefersReducedMotion();
  const groupRefs = useRef([]);

  const positionedMarkers = useMemo(() => {
    return markers.map((marker) => {
      const anchor = getMarkerAnchorRef(marker);
      const { x, z } = refToWorld(anchor.refX, anchor.refY);
      const y = getTerrainHeightAtRef(anchor.refX, anchor.refY) + anchor.yOffset;
      return {
        ...marker,
        position: [x, y, z],
      };
    });
  }, [markers]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    positionedMarkers.forEach((marker, idx) => {
      const grp = groupRefs.current[idx];
      if (!grp) return;
      grp.position.y = marker.position[1] + Math.sin(t * 2.0 + idx * 0.85) * 0.045;
    });
  });

  return (
    <group name="island-markers">
      {positionedMarkers.map((marker, idx) => {
        const isSelected = selectedId === marker.id;
        return (
          <group
            key={marker.id}
            ref={(el) => {
              groupRefs.current[idx] = el;
            }}
            position={marker.position}
          >
            <Html center zIndexRange={[10, 0]}>
              <button
                type="button"
                className={`map-marker ${isSelected ? 'is-selected' : ''}`}
                aria-label={`${marker.id}. ${marker.name} (${marker.route})`}
                aria-pressed={isSelected}
                onClick={() => onSelectMarker(marker)}
              >
                <span className="map-marker__badge">{marker.id}</span>
                <span className="map-marker__label">{marker.name}</span>
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
