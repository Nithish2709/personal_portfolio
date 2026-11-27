import content from '../content/content.json';

/**
 * Skill Tower - District 2
 */
export default function Skills() {
  const { skills } = content;

  return (
    <div className="page-wrapper page-fade">
      <div className="content-panel">
        <div className="section-header">
          <h1>District 2: Skill Tower</h1>
          <h2>Technical Skills</h2>
          <p>Grouped by domain. No percentage levels — just the tools I work with.</p>
        </div>

        {skills.groups.map((group, idx) => (
          <div key={group.title} className="skill-group">
            <h3>{group.title}</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {group.items.map((skill, sidx) => (
                <span key={sidx} className="skill-tag">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
