import content from '../content/content.json';

/**
 * Internship Plaza - District 4
 */
export default function Internship() {
  const { internship } = content;

  return (
    <div className="page-wrapper page-fade">
      <div className="content-panel">
        <div className="section-header">
          <h1>District 4: Internship Plaza</h1>
          <h2>{internship.company}</h2>
          <p style={{ color: '#ff00ff', fontFamily: "'JetBrains Mono', monospace", marginBottom: '0.5rem' }}>
            {internship.role} &bull; {internship.period}
          </p>
        </div>

        <div style={{ marginTop: '1.5rem' }}>
          <h3 style={{ color: '#00f3ff', fontFamily: "'JetBrains Mono', monospace", marginBottom: '1rem' }}>
            Contributions
          </h3>
          <ul style={{ color: '#a8a8b8', lineHeight: '1.8', marginLeft: '1.5rem' }}>
            {internship.bullets.map((b, idx) => (
              <li key={idx}>{b}</li>
            ))}
          </ul>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <a
            href={internship.dashboardLink}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              background: 'transparent',
              border: '1px solid #00f3ff',
              color: '#00f3ff',
              padding: '0.75rem 1.5rem',
              borderRadius: '6px',
              fontFamily: "'JetBrains Mono', monospace",
              fontWeight: '600',
              transition: 'all 150ms ease',
            }}
          >
            View Live Dashboard &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
