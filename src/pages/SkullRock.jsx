import content from '../content/content.json';
import EnvLinkButton from '../components/EnvLinkButton';
import PageLayout from '../components/PageLayout';

export default function SkullRock({ onNavigate }) {
  const data = content.achievements;

  return (
    <PageLayout
      number={data.number}
      title={data.title}
      subtitle={data.subtitle}
      theme={data.theme}
      next={data.next}
      onNavigate={onNavigate}
    >
      <div className="achievements-grid">
        {data.cards.map((card) => (
          <article key={card.id} className="section-card stat-card">
            <div className="stat-card__headline">{card.headline}</div>
            <h2 className="section-card__title">{card.title}</h2>
            <p className="stat-card__detail">{card.detail}</p>
            {card.linkKey && (
              <div className="stat-card__actions">
                <EnvLinkButton linkKey={card.linkKey} label={card.linkLabel} />
              </div>
            )}
          </article>
        ))}
      </div>
    </PageLayout>
  );
}
