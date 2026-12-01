/**
 * Pirate's Lookout - Location 6: Education
 * Theme: Lighthouse / cliff - navy, gold trim, beacon light sweep
 */
export default function PiratesLookout({ data }) {
  return (
    <div className="lookout-content">
      <h3 className="accent">Education</h3>
      <p className="intro">{data.intro}</p>
      <div className="edu-list">
        {data.items.map((edu, idx) => (
          <div key={idx} className="edu-item">
            <div>
              <h4>{edu.degree}</h4>
              <p className="institution">{edu.institution}</p>
              <p className="period">{edu.period}</p>
              <p className="note">{edu.note}</p>
            </div>
            <div className="score-wrap">
              <div className="score-label">Grade</div>
              <div className="score-value">{edu.cgpa || edu.score}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
