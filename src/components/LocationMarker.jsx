import { useState } from 'react';

/**
 * LocationMarker - Interactive hotspot on the authentic treasure island map.
 * Positioned using responsive percentage coordinates (x%, y%).
 * Keyboard accessible with rich vintage parchment tooltips.
 */
export default function LocationMarker({ location, x, y, onClick, isCurrent }) {
  const [isHovered, setIsHovered] = useState(false);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(location.id);
    }
  };

  return (
    <div
      className="map-marker-anchor"
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: 'translate(-50%, -50%)',
        zIndex: isHovered ? 50 : 25,
      }}
    >
      <button
        onClick={() => onClick(location.id)}
        onKeyDown={handleKeyDown}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        type="button"
        className={`treasure-marker-btn ${isCurrent ? 'is-active-loc' : ''} ${isHovered ? 'is-hovered' : ''}`}
        aria-label={`Explore Location ${location.number}: ${location.name} - ${location.subtitle || ''}`}
      >
        <span className="marker-number">{location.number === 8 ? '✕' : location.number}</span>
        <span className="marker-radar-ring" />
      </button>

      {/* Parchment Tooltip Card */}
      {isHovered && (
        <div className="marker-tooltip-card" role="tooltip">
          <div className="tooltip-header">
            <span className="tooltip-num">#{location.number}</span>
            <span className="tooltip-name">{location.name}</span>
          </div>
          {location.subtitle && (
            <div className="tooltip-sub">{location.subtitle}</div>
          )}
          <div className="tooltip-action">
            <span>Click to travel &rarr;</span>
          </div>
        </div>
      )}
    </div>
  );
}
