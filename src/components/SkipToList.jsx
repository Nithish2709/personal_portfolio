/**
 * SkipToList - Accessible, rich directory menu of all 8 island locations.
 * Provides a text alternative for the illustrated treasure map.
 */
export default function SkipToList({ locations, onNavigate }) {
  return (
    <div className="skip-list-container">
      <p className="skip-list-intro">
        Select an expedition stop to navigate directly to that section of the portfolio:
      </p>
      <ul className="skip-list-grid">
        {locations.map((loc) => (
          <li key={loc.id} className="skip-list-item">
            <button
              type="button"
              className="skip-list-btn"
              onClick={() => onNavigate(loc.id)}
            >
              <span className="skip-loc-badge">
                {loc.number === 8 ? '✕' : `#${loc.number}`}
              </span>
              <div className="skip-loc-info">
                <span className="skip-loc-name">{loc.name}</span>
                {loc.subtitle && (
                  <span className="skip-loc-sub">{loc.subtitle}</span>
                )}
              </div>
              <span className="skip-loc-arrow">&rarr;</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
