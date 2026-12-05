import content from '../content/content.json';
import PageLayout from '../components/PageLayout';

export default function ParrotPoint({ onNavigate }) {
  const data = content.skills;

  return (
    <PageLayout
      number={data.number}
      title={data.title}
      subtitle={data.subtitle}
      theme={data.theme}
      next={data.next}
      onNavigate={onNavigate}
    >
      <div className="skills-grid">
        {data.groups.map((group) => (
          <section key={group.name} className="section-card">
            <h2 className="section-card__title">{group.name}</h2>
            <ul className="tag-list">
              {group.items.map((skill) => (
                <li key={skill} className="skill-tag">
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </PageLayout>
  );
}
