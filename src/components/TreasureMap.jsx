import { useState, useMemo } from 'react';
import AnimatedTreasureMap from './AnimatedTreasureMap';
import { SVG_LOCATIONS } from '../constants/mapCoordinates';
import SkipToList from './SkipToList';
import content from '../content/content.json';

/**
 * TreasureMap - The Landing Page with living, fully animated SVG Treasure Island map.
 */
export default function TreasureMap({
  onLocationSelect,
  onSkipListToggle,
  skipListVisible,
  reducedMotion,
  site,
}) {
  const [travelStatus, setTravelStatus] = useState('');

  // Enrich locations list with subtitles
  const locationsWithMeta = useMemo(() => {
    return content.locations.map((loc) => {
      const pageData = content[loc.id] || {};
      const coords = SVG_LOCATIONS[loc.id] || { x: 50, y: 50 };
      return {
        ...loc,
        subtitle: pageData.subtitle || '',
        coords,
      };
    });
  }, []);

  return (
    <div className="treasure-landing-page">
      {/* Top Parchment Command Bar */}
      <header className="island-header">
        <div className="header-badge">
          <span className="skull-icon">☠</span>
          <span className="island-subtitle">3D FLOATING ISLAND · AI & DATA SCIENCE</span>
        </div>
        <h1 className="island-main-title">{site.title || "Nithish's Island"}</h1>
        <p className="island-tagline">{site.tagline}</p>

        <div className="header-actions">
          <button
            type="button"
            className="parchment-btn"
            onClick={onSkipListToggle}
            aria-expanded={skipListVisible}
          >
            📜 Island Directory
          </button>
          <button
            type="button"
            className="parchment-btn start-expedition"
            onClick={() => onLocationSelect('shipwreck-shores')}
          >
            ⚓ Begin Expedition (#1)
          </button>
        </div>
      </header>

      {/* Main Animated SVG Map Stage */}
      <main className="map-stage-outer">
        <div className="map-stage-frame">
          <AnimatedTreasureMap
            onLocationSelect={onLocationSelect}
            reducedMotion={reducedMotion}
            onWalkStatusChange={setTravelStatus}
          />

          {/* Travel status banner during walk */}
          {travelStatus && (
            <div className="travel-status-bar" role="status" aria-live="polite">
              <span className="compass-spin">🧭</span> {travelStatus}
            </div>
          )}
        </div>

        {/* Quick Travel Interactive Legend Strip */}
        <nav className="island-legend-strip" aria-label="Quick Travel Legend">
          <span className="legend-strip-title">EXPLORE THE ISLAND:</span>
          <div className="legend-buttons-row">
            {locationsWithMeta.map((loc) => (
              <button
                key={loc.id}
                type="button"
                className="legend-spot-btn"
                onClick={() => onLocationSelect(loc.id)}
                title={`Visit ${loc.name} (${loc.subtitle})`}
              >
                <span className="spot-num">{loc.number === 8 ? '✕' : loc.number}</span>
                <span className="spot-name">{loc.name}</span>
                <span className="spot-sub">({loc.subtitle})</span>
              </button>
            ))}
          </div>
        </nav>
      </main>

      {/* Accessible Skip List / Island Directory Modal */}
      {skipListVisible && (
        <div className="directory-modal-backdrop" onClick={onSkipListToggle}>
          <div
            className="directory-modal-content"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Island Locations Directory"
          >
            <div className="directory-modal-header">
              <h2>📜 Island Locations Directory</h2>
              <button
                type="button"
                className="close-modal-btn"
                onClick={onSkipListToggle}
                aria-label="Close directory"
              >
                ✕
              </button>
            </div>
            <SkipToList
              locations={locationsWithMeta}
              onNavigate={(id) => {
                onSkipListToggle();
                onLocationSelect(id);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
