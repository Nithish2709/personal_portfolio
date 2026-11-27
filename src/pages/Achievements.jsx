import content from '../content/content.json';

/**
 * Achievement Arena - District 6
 */
export default function Achievements() {
  const { achievements } = content;

  return (
    <div className="page-wrapper page-fade">
      <div className="content-panel">
        <div className="section-header">
          <h1>District 6: Achievement Arena</h1>
          <h2>Competitive Programming</h2>
          <p>Rankings and stats across coding platforms.</p>
        </div>

        <div className="stat-grid">
          {achievements.map((a, idx) => (
            <div key={idx} className="stat-card">
              <h4>{a.number}</h4>
              <p>{a.label}</p>
              <p style={{ color: '#a8a8b8', fontSize: '0.85rem', marginTop: '0.5rem' }}>
                {a.subtitle}
              </p>
              {a.awardedBy && (
                <p style={{ color: '#6b6b7f', fontSize: '0.8rem', marginTop: '0.5rem' }}>
                  {a.awardedBy} &bull; {a.period}
                </p>
              )}
              {a.url && (
                <a href={a.url} target="_blank" rel="noopener noreferrer">
                  View Profile &rarr;
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
