import content from '../content/content.json';

/**
 * Education Block - District 5
 */
export default function Education() {
  const { education } = content;

  return (
    <div className="page-wrapper page-fade">
      <div className="content-panel">
        <div className="section-header">
          <h1>District 5: Education Block</h1>
          <h2>Academic Background</h2>
          <p>B.Tech AI & Data Science and school qualifications.</p>
        </div>

        <div className="edu-list">
          {education.map((edu, idx) => (
            <div key={idx} className="edu-item">
              <div>
                <h4>{edu.degree}</h4>
                <p style={{ color: '#a8a8b8', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                  {edu.institution}
                </p>
              </div>
              <div className="details" style={{ textAlign: 'right', minWidth: '120px' }}>
                <div style={{ color: '#a8a8b8', fontSize: '0.9rem', marginBottom: '0.25rem' }}>
                  {edu.period}
                </div>
                <div className="score">
                  {edu.cgpa || edu.score}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
