/**
 * Skull Rock - Location 5: Achievements
 * Theme: Dark rocky - charcoal, bone white, stone textures, dim lighting
 */
export default function SkullRock({ data }) {
  return (
    <div className="skull-content">
      <h3 className="accent">Achievements</h3>
      <p className="intro">{data.intro}</p>
      <div className="stat-grid">
        {data.stats.map((stat, idx) => (
          <div key={idx} className="stat-card">
            <h4>{stat.number}</h4>
            <p>{stat.label}</p>
            <p className="subtitle">{stat.subtitle}</p>
            {stat.awardedBy && (
              <p className="awarded">{stat.awardedBy} &bull; {stat.period}</p>
            )}
            {stat.url && (
              <a href={stat.url} target="_blank" rel="noopener noreferrer">
                View Profile &rarr;
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
