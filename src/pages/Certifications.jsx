import content from '../content/content.json';

/**
 * Certification Hall - District 7
 */
export default function Certifications() {
  const { certifications } = content;

  return (
    <div className="page-wrapper page-fade">
      <div className="content-panel">
        <div className="section-header">
          <h1>District 7: Certification Hall</h1>
          <h2>Certificates</h2>
          <p>Issuer and year for each certification.</p>
        </div>

        <div className="cert-grid">
          {certifications.map((cert, idx) => (
            <div key={idx} className="cert-card">
              <h4>{cert.title}</h4>
              <p style={{ color: '#a8a8b8', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                {cert.issuer}
              </p>
              <span className="year">{cert.year}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
