import { WAYPOINTS } from '../constants/waypointData';

/**
 * UIOverlay - The antique map overlays:
 * - Carved woodblock title banner: "TREASURE ISLAND" & "ADVENTURE AWAITS"
 * - Antique Quote scroll (top-right)
 * - Interactive Legend Panel (bottom-left)
 * - Decorative Compass Rose with rotating needle
 * - Scroll indicator
 */
export default function UIOverlay({
  onSelectWaypoint,
  activeWaypoint,
  hoveredWaypoint,
  onResetView,
}) {
  return (
    <div className="ui-overlay-container" pointer-events="none">
      {/* 1. HERO TITLE BANNER (Top-Left) */}
      <header className="hero-banner-wrap">
        <div className="skull-crest">
          <span>☠</span>
        </div>
        <div className="title-scroll-ribbon">
          <h1 className="main-island-title">TREASURE ISLAND</h1>
          <div className="ribbon-tail left" />
          <div className="ribbon-tail right" />
        </div>
        <div className="adventure-awaits-badge">
          <span>ADVENTURE AWAITS</span>
        </div>
      </header>

      {/* 2. ANTIQUE POEM SCROLL (Top-Right) */}
      <aside className="quote-parchment-scroll">
        <div className="scroll-pin" />
        <p className="quote-line">"Seek the treasure</p>
        <p className="quote-line">not just for gold,</p>
        <p className="quote-line">but for the stories</p>
        <p className="quote-line">you'll take home</p>
        <p className="quote-highlight">bold."</p>
        <div className="scroll-flourish">❦</div>
      </aside>

      {/* 3. INTERACTIVE COMPASS ROSE (Middle-Left) */}
      <div className="antique-compass-widget" onClick={onResetView} title="Reset to Map Overview">
        <svg viewBox="0 0 100 100" width="90" height="90" className="compass-svg">
          <circle cx="50" cy="50" r="46" fill="#f5e8c8" stroke="#4a3116" strokeWidth="2.5" />
          <circle cx="50" cy="50" r="41" fill="none" stroke="#785226" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="50" cy="50" r="32" fill="none" stroke="#785226" strokeWidth="1" />
          {/* Cardinal Directions */}
          <text x="50" y="14" textAnchor="middle" className="compass-cardinal">N</text>
          <text x="89" y="54" textAnchor="middle" className="compass-cardinal">E</text>
          <text x="50" y="93" textAnchor="middle" className="compass-cardinal">S</text>
          <text x="12" y="54" textAnchor="middle" className="compass-cardinal">W</text>
          {/* Animated Needle */}
          <g className="compass-interactive-needle">
            <polygon points="50,18 46,50 54,50" fill="#dc2626" />
            <polygon points="50,82 46,50 54,50" fill="#292524" />
            <circle cx="50" cy="50" r="4.5" fill="#f59e0b" stroke="#3b2612" strokeWidth="1.5" />
          </g>
        </svg>
      </div>

      {/* 4. LEGEND PANEL (Bottom-Left) */}
      <nav className="legend-parchment-panel" aria-label="Island Legend">
        <div className="legend-header">
          <h3>— LEGEND —</h3>
        </div>
        <ul className="legend-list">
          {WAYPOINTS.map((wp) => {
            const isSelected = activeWaypoint?.id === wp.id;
            const isHovered = hoveredWaypoint?.id === wp.id;
            return (
              <li key={wp.id}>
                <button
                  type="button"
                  className={`legend-item-btn ${isSelected ? 'is-selected' : ''} ${isHovered ? 'is-hovered' : ''}`}
                  onClick={() => onSelectWaypoint(wp)}
                >
                  <span className="legend-num">{wp.id === 8 ? '✕' : `${wp.id}.`}</span>
                  <span className="legend-name">{wp.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
        <div className="legend-warning">
          <span className="warning-skull">☠</span>
          <span className="warning-text">BEWARE! Danger lurks for the unprepared...</span>
        </div>
      </nav>

      {/* 5. HOVER TOOLTIP PILL */}
      {hoveredWaypoint && !activeWaypoint && (
        <div className="hover-waypoint-pill">
          <span className="pill-num">#{hoveredWaypoint.id}</span>
          <span className="pill-name">{hoveredWaypoint.name}</span>
          <span className="pill-hint">(Click to fly)</span>
        </div>
      )}

      {/* 6. SCROLL EXPEDITION HINT */}
      <div className="scroll-expedition-indicator">
        <span className="scroll-arrow">↓</span>
        <span className="scroll-label">Scroll to fly across the island & discover portfolio</span>
      </div>
    </div>
  );
}
