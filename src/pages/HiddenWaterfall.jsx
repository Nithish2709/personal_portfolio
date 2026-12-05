import content from '../content/content.json';
import EnvLinkButton from '../components/EnvLinkButton';
import PageLayout from '../components/PageLayout';

export default function HiddenWaterfall({ onNavigate }) {
  const data = content.internship;

  return (
    <PageLayout
      number={data.number}
      title={data.title}
      subtitle={data.subtitle}
      theme={data.theme}
      next={data.next}
      onNavigate={onNavigate}
    >
      <section className="section-card internship-card">
        <div className="internship-card__meta">
          <h2 className="section-card__title">{data.role}</h2>
          <p className="internship-card__company">
            <strong>{data.company}</strong> · {data.duration}
          </p>
        </div>

        <ul className="section-list">
          {data.highlights.map((bullet, idx) => (
            <li key={idx}>{bullet}</li>
          ))}
        </ul>

        <div className="internship-card__actions">
          <EnvLinkButton linkKey={data.ctaLinkKey} label={data.ctaLabel} />
        </div>
      </section>
    </PageLayout>
  );
}
