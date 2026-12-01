/**
 * Shipwreck Shores - Location 1: About Me
 * Theme: Beach / Shipwreck - sandy shore, driftwood, sea tones
 */
export default function ShipwreckShores({ data, site }) {
  return (
    <div className="shipwreck-content">
      <div className="hero-panel">
        <h3 className="accent">About Me</h3>
        <h1>{data.name}</h1>
        <p className="tagline">{site.tagline}</p>
        <p className="status">{data.status}</p>
        <p className="college">{data.college}</p>
        <p className="location">{data.location}</p>
      </div>

      <div className="bio-panel">
        <h3 className="accent">My Story</h3>
        <p>{data.bio}</p>
      </div>

      <div className="photo-panel">
        <div className="photo-placeholder">NK</div>
        <p className="photo-caption">Photo placeholder — initials "NK" until a real photo is added.</p>
      </div>

      <div className="contact-panel">
        <h3 className="accent">Reach Me</h3>
        <p>No phone number on this island. Connect via:</p>
        <div className="contact-links">
          <a href={`mailto:${site.email}`} className="contact-link">
            {site.email}
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="contact-link">
            GitHub
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="contact-link">
            LinkedIn
          </a>
        </div>
      </div>
    </div>
  );
}
