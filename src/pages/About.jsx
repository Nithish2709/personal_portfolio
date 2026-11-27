import content from '../content/content.json';

/**
 * About Me - District 1: Start Gate
 */
export default function About() {
  const { site, about } = content;

  return (
    <div className="page-wrapper page-fade">
      <div className="content-panel">
        <div className="section-header">
          <h1>District 1: Start Gate</h1>
          <h2>About Me</h2>
          <p>{about.tagline}</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
          <div>
            <h3 style={{ color: '#00f3ff', fontFamily: "'JetBrains Mono', monospace", marginBottom: '1rem' }}>
              {about.name}
            </h3>
            <p style={{ color: '#a8a8b8', marginBottom: '1rem' }}>
              {about.status} at {about.college}
            </p>
            <p style={{ color: '#a8a8b8', marginBottom: '1.5rem' }}>
              Location: {about.location}
            </p>
            <p style={{ color: '#a8a8b8', fontStyle: 'italic', maxWidth: '40ch' }}>
              "I build AI and data tools that turn messy data into decisions."
            </p>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{
              width: '160px',
              height: '160px',
              borderRadius: '50%',
              background: '#1e1e2e',
              border: '2px solid #00f3ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: "'JetBrains Mono', monospace",
              color: '#00f3ff',
              fontSize: '14px',
              textAlign: 'center',
            }}>
              Photo<br/>Placeholder
            </div>
          </div>
        </div>

        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid #2a2a3a' }}>
          <h3 style={{ color: '#ff00ff', fontFamily: "'JetBrains Mono', monospace", marginBottom: '1rem' }}>
            Contact
          </h3>
          <p style={{ color: '#a8a8b8', fontSize: '0.95rem' }}>
            No phone number on this site. Reach me at:
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
            <a href={`mailto:${site.email}`} style={{ color: '#00f3ff', fontFamily: "'JetBrains Mono', monospace" }}>
              {site.email}
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" style={{ color: '#00f3ff', fontFamily: "'JetBrains Mono', monospace" }}>
              GitHub
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: '#00f3ff', fontFamily: "'JetBrains Mono', monospace" }}>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
