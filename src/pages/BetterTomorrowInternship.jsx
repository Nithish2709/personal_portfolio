import content from '../content/content.json';

/**
 * Better Tomorrow - MERN Stack Internship (additional page accessible from Pirates Lookout)
 * Theme: Web/dev, navy + gold, code bracket accents.
 */
export default function BetterTomorrowInternship() {
  const data = content['pirates-lookout-internship'];

  return (
    <div className="better-tomorrow-content">
      <h3 className="accent">Internship</h3>
      <h2>{data.company}</h2>
      <p className="role">{data.role}</p>
      <p className="period">{data.period}</p>

      <div className="bullets-panel">
        <h4 className="accent">What I did</h4>
        <ul>
          {data.bullets.map((b, idx) => (
            <li key={idx}>{b}</li>
          ))}
        </ul>
      </div>

      <div className="tech-stack-panel">
        <h4 className="accent">Tech Stack</h4>
        <p>{data.techStack}</p>
      </div>
    </div>
  );
}
