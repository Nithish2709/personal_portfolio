/**
 * Jungle Pass - Location 3: Projects
 * Theme: Dense forest - dark green, vines, moss, earthy browns
 */
export default function JunglePass({ data }) {
  return (
    <div className="jungle-content">
      <h3 className="accent">My Projects</h3>
      <p className="intro">{data.intro}</p>
      <div className="project-grid">
        {data.projects.map((proj) => (
          <div key={proj.id} className="project-card">
            <h3>{proj.title}</h3>
            <span className="label">Problem</span>
            <p>{proj.problem}</p>
            <span className="label">I built</span>
            <p>{proj.built}</p>
            {proj.result && (
              <>
                <span className="label">Result</span>
                <p>{proj.result}</p>
              </>
            )}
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
  );
}
