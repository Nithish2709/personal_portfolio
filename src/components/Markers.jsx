import { useMemo } from 'react';
import { Html } from '@react-three/drei';
import { getTerrainHeightAtRef, refToWorld } from '../utils/islandTerrain';

/**
 * Renders the 8 clickable numbered markers anchored directly to 3D island coordinates.
 * Each marker uses an accessible <button> inside <Html> so it remains focusable
 * and meets the 44px minimum touch target requirement.
 */
export default function Markers({ markers, selectedId, onSelectMarker }) {
  const positionedMarkers = useMemo(() => {
    return markers.map((marker) => {
      const { x, z } = refToWorld(marker.refX, marker.refY);
      const y = getTerrainHeightAtRef(marker.refX, marker.refY) + 0.36;
      return {
        ...marker,
        position: [x, y, z],
      };
    });
  }, [markers]);

  return (
    <group name="island-markers">
      {positionedMarkers.map((marker) => {
        const isSelected = selectedId === marker.id;
        return (
          <group key={marker.id} position={marker.position}>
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
