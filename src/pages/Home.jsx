import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import content from '../content/content.json';
import CameraRig from '../components/CameraRig';
import Clouds from '../components/Clouds';
import Island from '../components/Island';
import Landmarks from '../components/Landmarks';
import Markers from '../components/Markers';
import Overlays from '../components/Overlays';
import Sea from '../components/Sea';
import SeaMonster from '../components/SeaMonster';
import Ships from '../components/Ships';
import Trail from '../components/Trail';

/**
 * Homepage containing the hand-painted 3D Treasure Island map and 2D HTML overlays.
 */
export default function Home({ onNavigate }) {
  const [selectedMarker, setSelectedMarker] = useState(null);

  return (
    <main className="map-page">
      <div
        className="map-canvas-wrap"
        role="img"
        aria-label="Interactive 3D Treasure Island portfolio map with eight clickable landmarks"
      >
        <Canvas
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [0.2, 16.5, 14.8], fov: 38, near: 0.1, far: 100 }}
        >
          {/* Aged parchment background */}
          <color attach="background" args={['#e4cc96']} />

          {/* Warm key light from top-left + cool sky hemisphere fill */}
          <directionalLight
            position={[-10, 14, -8]}
            color="#ffe2a8"
            intensity={1.2}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <hemisphereLight args={['#bcd6e0', '#8f754f', 0.55]} />
          <ambientLight color="#ffe8bc" intensity={0.28} />

          <Sea />
          <Island />
          <Trail />
          <Landmarks />
          <Ships />
          <SeaMonster />
          <Clouds />

          <Markers
            markers={content.markers}
            selectedId={selectedMarker?.id ?? null}
            onSelectMarker={setSelectedMarker}
          />

          <CameraRig />
        </Canvas>
      </div>

      {/* 2D HTML Map Overlays */}
      <Overlays
        site={content.site}
        markers={content.markers}
        selectedId={selectedMarker?.id ?? null}
        onSelectMarker={setSelectedMarker}
      />

      {/* Selection feedback pill */}
      {selectedMarker && (
        <aside className="selection-pill" aria-live="polite">
          <strong>
            {selectedMarker.id}. {selectedMarker.name}
          </strong>
          <span className="selection-pill__route">Route: {selectedMarker.route}</span>
          {onNavigate && (
            <button
              type="button"
              className="selection-pill__enter"
              onClick={() => onNavigate(selectedMarker.route)}
            >
              Visit <span aria-hidden="true">→</span>
            </button>
          )}
        </aside>
      )}
    </main>
  );
}
