/**
 * Parchment-styled Loading Screen with spinning antique compass.
 */
export default function LoadingScreen({ isLoading }) {
  if (!isLoading) return null;

  return (
    <div className="parchment-loading-screen" role="status" aria-live="polite">
      <div className="loading-card">
        <div className="spinning-compass-wrap">
          <svg className="loading-compass-svg" viewBox="0 0 100 100" width="80" height="80">
            <circle cx="50" cy="50" r="44" fill="#f8edd2" stroke="#452b14" strokeWidth="3" />
            <circle cx="50" cy="50" r="38" fill="none" stroke="#785226" strokeWidth="1" strokeDasharray="3 2" />
            {/* Spinning Needle */}
            <g className="loading-needle">
              <polygon points="50,15 45,50 55,50" fill="#dc2626" />
              <polygon points="50,85 45,50 55,50" fill="#292524" />
              <circle cx="50" cy="50" r="5" fill="#f59e0b" stroke="#452b14" strokeWidth="1.5" />
            </g>
          </svg>
        </div>
        <h2 className="loading-title">CHARTING TREASURE ISLAND</h2>
        <p className="loading-subtitle">Unfolding ancient parchment & summoning sea winds...</p>
      </div>
    </div>
  );
}
