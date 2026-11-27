import content from '../content/content.json';

/**
 * Project Quarter - District 3
 */
export default function Projects() {
  const { projects } = content;

  return (
    <div className="page-wrapper page-fade">
      <div className="content-panel">
        <div className="section-header">
          <h1>District 3: Project Quarter</h1>
          <h2>Featured Projects</h2>
          <p>Problem, approach, result — written for non-technical recruiters.</p>
        </div>

        <div className="project-grid">
          {projects.map((proj) => (
            <div key={proj.id} className="project-card">
              <h3>{proj.title}</h3>
              <p style={{ marginBottom: '0.75rem' }}><strong>Problem:</strong> {proj.problem}</p>
              <p style={{ marginBottom: '0.75rem' }}><strong>Approach:</strong> {proj.approach}</p>
              <p style={{ marginBottom: '1rem' }}><strong>Result:</strong> {proj.result}</p>
              <div className="project-tags">
                {proj.tags.map((tag, idx) => (
                  <span key={idx} className="skill-tag">{tag}</span>
                ))}
              </div>
              <div className="project-links">
                {proj.links.map((link, idx) => (
                  <a key={idx} href={link.url} target="_blank" rel="noopener noreferrer">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
