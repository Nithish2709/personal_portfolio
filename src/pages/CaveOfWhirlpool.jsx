import content from '../content/content.json';
import PageLayout from '../components/PageLayout';

export default function CaveOfWhirlpool({ onNavigate }) {
  const data = content.certifications;

  // Show unconfirmed entries (e.g. "Design Thinking, NPTEL, 2025") only after setting confirmed: true in content.json
  const visibleCerts = data.items.filter((cert) => cert.confirmed !== false);

  return (
    <PageLayout
      number={data.number}
      title={data.title}
      subtitle={data.subtitle}
      theme={data.theme}
      next={data.next}
      onNavigate={onNavigate}
    >
      <ul className="cert-list">
        {visibleCerts.map((cert) => (
          <li key={`${cert.name}-${cert.issuer}`} className="section-card cert-item">
            <h2 className="section-card__title cert-item__name">{cert.name}</h2>
            <p className="cert-item__meta">
              <span>{cert.issuer}</span>
              <span aria-hidden="true"> · </span>
              <span>{cert.year}</span>
            </p>
          </li>
        ))}
      </ul>
    </PageLayout>
  );
}
