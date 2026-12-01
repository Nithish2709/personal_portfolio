/**
 * Hidden Waterfall - Location 4: Internships
 * Theme: Waterfall / pool - teal, water gradients, mist, blue-white spray
 * Includes both XYlofy AI and Better Tomorrow internships
 */
export default function HiddenWaterfall({ data }) {
  return (
    <div className="waterfall-content">
      <h3 className="accent">Internships</h3>
      <div className="intern-card">
        <h3>{data.internships[0].company}</h3>
        <p className="role">{data.internships[0].role}</p>
        <span className="period">{data.internships[0].period}</span>
        <ul>
          {data.internships[0].bullets.map((b, idx) => (
            <li key={idx}>{b}</li>
          ))}
        </ul>
        {data.internships[0].dashboardLink && (
          <a
            href={data.internships[0].dashboardLink}
            target="_blank"
            rel="noopener noreferrer"
            className="dashboard-link"
          >
            View Live Dashboard &rarr;
          </a>
        )}
      </div>

      <div className="intern-card">
        <h3>{data.internships[1].company}</h3>
        <p className="role">{data.internships[1].role}</p>
        <span className="period">{data.internships[1].period}</span>
        <ul>
          {data.internships[1].bullets.map((b, idx) => (
            <li key={idx}>{b}</li>
          ))}
        </ul>
        <p className="tech-stack">{data.internships[1].techStack}</p>
      </div>
    </div>
  );
}
