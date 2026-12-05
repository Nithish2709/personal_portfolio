import { useState } from 'react';

function SkullIcon({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M16 4C10.5 4 7 8 7 13.2c0 3 1.4 5.4 3.4 6.8V23h11.2v-3c2-1.4 3.4-3.8 3.4-6.8C25 8 21.5 4 16 4Z"
        fill="#efe1bf"
      />
      <circle cx="12.5" cy="13.5" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="19.5" cy="13.5" r="2.1" fill="currentColor" stroke="none" />
      <path d="M16 16.5 14.8 19h2.4L16 16.5Z" fill="currentColor" stroke="none" />
      <path d="M13 20.5V23M16 20.5V23M19 20.5V23" />
      <path d="M6 27.5 26 23.5M6 23.5 26 27.5" strokeWidth="1.6" />
    </svg>
  );
}

function CompassRoseSvg() {
  return (
    <svg
      className="map-compass__svg"
      viewBox="0 0 120 120"
      aria-hidden="true"
    >
      {/* Outer compass rings */}
      <circle cx="60" cy="60" r="39" fill="rgba(242, 224, 180, 0.35)" stroke="#3b2a1a" strokeWidth="1.8" />
      <circle cx="60" cy="60" r="35" fill="none" stroke="#3b2a1a" strokeWidth="1" />
      <circle cx="60" cy="60" r="25" fill="none" stroke="#3b2a1a" strokeWidth="0.9" strokeDasharray="2 3" />

      {/* Minor diagonal points (NE, SE, SW, NW) */}
      <polygon points="60,60 64,56 84,36 56,56" fill="#3b2a1a" />
      <polygon points="60,60 56,56 84,36 64,64" fill="#d8b878" stroke="#3b2a1a" strokeWidth="0.9" />
      <polygon points="60,60 64,64 84,84 56,64" fill="#3b2a1a" />
      <polygon points="60,60 64,56 84,84 56,64" fill="#d8b878" stroke="#3b2a1a" strokeWidth="0.9" />
      <polygon points="60,60 56,64 36,84 64,64" fill="#3b2a1a" />
      <polygon points="60,60 56,56 36,84 64,56" fill="#d8b878" stroke="#3b2a1a" strokeWidth="0.9" />
      <polygon points="60,60 56,56 36,36 56,64" fill="#3b2a1a" />
      <polygon points="60,60 64,56 36,36 56,64" fill="#d8b878" stroke="#3b2a1a" strokeWidth="0.9" />

      {/* Major cardinal points (N, E, S, W) */}
      <polygon points="60,18 65,55 60,60" fill="#3b2a1a" />
      <polygon points="60,18 55,55 60,60" fill="#f3e5c3" stroke="#3b2a1a" strokeWidth="1.1" />
      <polygon points="102,60 65,65 60,60" fill="#3b2a1a" />
      <polygon points="102,60 65,55 60,60" fill="#f3e5c3" stroke="#3b2a1a" strokeWidth="1.1" />
      <polygon points="60,102 55,65 60,60" fill="#3b2a1a" />
      <polygon points="60,102 65,65 60,60" fill="#f3e5c3" stroke="#3b2a1a" strokeWidth="1.1" />
      <polygon points="18,60 55,55 60,60" fill="#3b2a1a" />
      <polygon points="18,60 55,65 60,60" fill="#f3e5c3" stroke="#3b2a1a" strokeWidth="1.1" />

      <circle cx="60" cy="60" r="3.2" fill="#c9a13b" stroke="#3b2a1a" strokeWidth="1.2" />

      {/* Cardinal labels */}
      <text x="60" y="13" textAnchor="middle" className="map-compass__label">N</text>
      <text x="110" y="64" textAnchor="middle" className="map-compass__label">E</text>
      <text x="60" y="116" textAnchor="middle" className="map-compass__label">S</text>
      <text x="10" y="64" textAnchor="middle" className="map-compass__label">W</text>
    </svg>
  );
}

function AnchorSvg() {
  return (
    <svg
      className="map-anchor__svg"
      viewBox="0 0 80 88"
      aria-hidden="true"
      fill="none"
      stroke="#3b2a1a"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Top ring */}
      <circle cx="40" cy="12" r="6" fill="#d8b878" />
      {/* Vertical shank */}
      <path d="M40 18v52" strokeWidth="5" />
      {/* Crossbar */}
      <path d="M24 28h32" strokeWidth="4.2" />
      <circle cx="22" cy="28" r="2.2" fill="#3b2a1a" />
      <circle cx="58" cy="28" r="2.2" fill="#3b2a1a" />
      {/* Curved flukes */}
      <path d="M16 52c3 14 14 20 24 20s21-6 24-20" strokeWidth="4.6" />
      <polygon points="12,55 18,44 23,55" fill="#3b2a1a" stroke="none" />
      <polygon points="68,55 62,44 57,55" fill="#3b2a1a" stroke="none" />
    </svg>
  );
}

/**
 * 2D HTML map overlays matching the painted Treasure Island reference layout.
 */
export default function Overlays({ site, markers, selectedId, onSelectMarker }) {
  const [noteDismissed, setNoteDismissed] = useState(false);
  const [legendOpenMobile, setLegendOpenMobile] = useState(false);

  return (
    <>
      {/* Warm aged-parchment vignette around the map edges */}
      <div className="parchment-vignette" aria-hidden="true" />

      <div className="map-overlays">
        {/* Top-left ribbon Title Banner with skull */}
        <header className="map-title">
          <div className="map-title__skull">
            <SkullIcon className="map-title__skull-svg" />
          </div>
          <div className="map-title__ribbon">
            <h1 className="map-title__heading">{site.title}</h1>
          </div>
          <div className="map-title__subribbon">
            <span>{site.subtitle}</span>
          </div>
        </header>

        {/* Left-side 8-point ink-brown Compass Rose */}
        <div className="map-compass" aria-label="Compass rose showing North, East, South, and West">
          <CompassRoseSvg />
        </div>

        {/* Top-right parchment Note Card */}
        {!noteDismissed && (
          <aside className="map-note" aria-label="Explorer's note">
            <button
              type="button"
              className="map-note__close"
              aria-label="Dismiss note"
              onClick={() => setNoteDismissed(true)}
            >
              ×
            </button>
            <p className="map-note__text">{site.note}</p>
          </aside>
        )}

        {/* Bottom-left Legend Box */}
        <section
          className={`map-legend ${legendOpenMobile ? 'is-open' : ''}`}
          aria-label="Map Legend"
        >
          <button
            type="button"
            className="map-legend__mobile-toggle"
            aria-expanded={legendOpenMobile}
            onClick={() => setLegendOpenMobile((prev) => !prev)}
          >
            {legendOpenMobile ? 'Hide Legend' : 'Legend (1–8)'}
          </button>

          <div className="map-legend__scroll">
            <div className="map-legend__header">
              <span className="map-legend__rule" aria-hidden="true" />
              <h2 className="map-legend__title">{site.legendTitle}</h2>
              <span className="map-legend__rule" aria-hidden="true" />
            </div>

            <ol className="map-legend__list">
              {markers.map((marker) => {
                const isSelected = selectedId === marker.id;
                return (
                  <li key={marker.id}>
                    <button
                      type="button"
                      className={`map-legend__item ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => {
                        onSelectMarker(marker);
                        setLegendOpenMobile(false);
                      }}
                    >
                      <span className="map-legend__num">{marker.id}.</span>
                      <span>{marker.name}</span>
                    </button>
                  </li>
                );
              })}
            </ol>

            <div className="map-legend__warning">
              <div className="map-legend__warning-head">
                <span className="map-legend__beware">BEWARE!</span>
                <SkullIcon className="map-legend__warning-skull" />
              </div>
              <p className="map-legend__warning-body">
                Danger lurks for the unprepared.
              </p>
            </div>
          </div>
        </section>

        {/* Bottom-right Anchor Icon */}
        <div className="map-anchor" aria-hidden="true">
          <AnchorSvg />
        </div>
      </div>
    </>
  );
}
