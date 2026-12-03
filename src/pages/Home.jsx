import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import content from '../content/content.json';
import CameraRig from '../components/CameraRig';
import Island from '../components/Island';
import Markers from '../components/Markers';
import Sea from '../components/Sea';

/**
 * Homepage containing the 3D Treasure Island scene.
 * Overlays, dashed trail, and Mini-Me walk are added in Steps 4–6.
 */
export default function Home() {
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
          camera={{ position: [0.3, 11.8, 10.6], fov: 38, near: 0.1, far: 100 }}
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
          <hemisphereLight args={['#bcd6e0', '#8f754f', 0.5]} />
          <ambientLight color="#ffe8bc" intensity={0.25} />

          <Sea />
          <Island />
          <Markers
            markers={content.markers}
            selectedId={selectedMarker?.id ?? null}
            onSelectMarker={setSelectedMarker}
          />

          <CameraRig />
        </Canvas>
      </div>

      {/* Temporary selection feedback bar for Steps 1–3 verification */}
      {selectedMarker && (
        <aside className="selection-pill" aria-live="polite">
          <strong>
            {selectedMarker.id}. {selectedMarker.name}
          </strong>
          <span className="selection-pill__route">Route: {selectedMarker.route}</span>
        </aside>
      )}
    </main>
  );
}
