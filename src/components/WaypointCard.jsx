/**
 * Parchment-styled Waypoint Information Card.
 * Pops up when a 3D numbered marker is selected.
 */
export default function WaypointCard({ waypoint, onClose, onExplore }) {
  if (!waypoint) return null;

  return (
    <aside className="waypoint-parchment-card" role="dialog" aria-label={waypoint.name}>
      <button
        type="button"
        className="card-close-btn"
        onClick={onClose}
        aria-label="Close card"
      >
        ✕
      </button>

      <div className="card-badge-row">
        <span className="card-number-badge">
          {waypoint.id === 8 ? '✕' : `#${waypoint.id}`}
        </span>
        <span className="card-category">{waypoint.subtitle}</span>
      </div>

      <h3 className="card-title">{waypoint.name}</h3>
      <p className="card-desc">{waypoint.description}</p>
      
      {waypoint.details && (
        <p className="card-details">{waypoint.details}</p>
      )}

      {waypoint.stats && (
        <div className="card-stats-pill">
          <span>⚔ {waypoint.stats}</span>
        </div>
      )}

      <div className="card-actions">
        <button
          type="button"
          className="card-btn primary"
          onClick={() => onExplore(waypoint)}
        >
          Explore Waypoint &rarr;
        </button>
      </div>
    </aside>
  );
}
