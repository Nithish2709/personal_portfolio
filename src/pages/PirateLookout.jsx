import content from '../content/content.json';
import PageLayout from '../components/PageLayout';

export default function PirateLookout({ onNavigate }) {
  const data = content.education;

  return (
    <PageLayout
      number={data.number}
      title={data.title}
      subtitle={data.subtitle}
      theme={data.theme}
      next={data.next}
      onNavigate={onNavigate}
    >
      <ol className="timeline-list">
        {data.timeline.map((entry, idx) => (
          <li key={idx} className="section-card timeline-item">
            <span className="timeline-item__years">{entry.years}</span>
            <h2 className="section-card__title">{entry.degree}</h2>
            <p className="timeline-item__school">{entry.institution}</p>
            <p className="timeline-item__score">{entry.score}</p>
          </li>
        ))}
      </ol>
    </PageLayout>
  );
}
