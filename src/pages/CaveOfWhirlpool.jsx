/**
 * Cave of Whirlpool - Location 7: Certifications
 * Theme: Mystical cave - purple, indigo, swirl patterns, glowing crystals
 */
export default function CaveOfWhirlpool({ data }) {
  return (
    <div className="cave-content">
      <h3 className="accent">Certifications</h3>
      <p className="intro">{data.intro}</p>
      <div className="cert-grid">
        {data.certs.map((cert, idx) => (
          <div key={idx} className="cert-card">
            <h4>{cert.title}</h4>
            <p className="issuer">{cert.issuer}</p>
            <span className="year">{cert.year}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
