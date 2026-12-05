import content from '../content/content.json';
import EnvLinkButton from '../components/EnvLinkButton';
import PageLayout from '../components/PageLayout';

export default function JunglePass({ onNavigate }) {
  const data = content.projects;

  return (
    <PageLayout
      number={data.number}
      title={data.title}
      subtitle={data.subtitle}
      theme={data.theme}
      next={data.next}
      onNavigate={onNavigate}
    >
      <div className="projects-grid">
        {data.items.map((project) => (
          <article key={project.id} className="section-card project-card">
            <h2 className="section-card__title">{project.name}</h2>

            <p className="project-card__line">
              <strong>{data.labels.problem}:</strong> {project.problem}
            </p>

            <p className="project-card__line">
              <strong>{data.labels.built}:</strong> {project.built}
            </p>

            {project.result && (
              <p className="project-card__result">
                <strong>{data.labels.result}:</strong> {project.result}
              </p>
            )}

            <ul className="tag-list">
              {project.tags.map((tag) => (
                <li key={tag} className="skill-tag">
                  {tag}
                </li>
              ))}
            </ul>

            <div className="project-card__actions">
              <EnvLinkButton linkKey={project.linkKey} label={project.linkLabel} />
            </div>
          </article>
        ))}
      </div>
    </PageLayout>
  );
}
