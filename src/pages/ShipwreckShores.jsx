import content from '../content/content.json';
import PageLayout from '../components/PageLayout';

export default function ShipwreckShores({ onNavigate }) {
  const data = content.about;

  return (
    <PageLayout
      number={data.number}
      title={data.title}
      subtitle={data.subtitle}
      theme={data.theme}
      next={data.next}
      onNavigate={onNavigate}
    >
      <div className="section-card">
        <p className="about-intro">{data.intro}</p>
        <ul className="section-list">
          {data.highlights.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      </div>
    </PageLayout>
  );
}
