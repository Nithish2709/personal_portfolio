/**
 * Parrot Point - Location 2: Skills
 * Theme: Tropical jungle summit - parrot green, palm leaves, bright accents
 */
export default function ParrotPoint({ data }) {
  return (
    <div className="parrot-content">
      <h3 className="accent">My Skills</h3>
      <p className="intro">{data.intro}</p>
      {data.groups.map((group) => (
        <div key={group.title} className="skill-group">
          <h4 className="accent">{group.title}</h4>
          <div className="tag-wrap">
            {group.items.map((skill, sidx) => (
              <span key={sidx} className="skill-tag">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
