/**
 * Treasure Cove - Location 8: Contact & Resume
 * Theme: Warm gold - amber, jewel tones, chests, coins
 * No cave gate - only "Back to Map" button
 */
export default function TreasureCove({ data, site }) {
  return (
    <div className="treasure-content">
      <h3 className="accent">Get in Touch</h3>
      <p className="intro">No phone number on this island. Reach me at:</p>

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

      <div className="resume-panel">
        <a href={data.resumeUrl} className="resume-download" target="_blank" rel="noopener noreferrer">
          &#x1F4DC; Download Resume (PDF)
        </a>
        <p className="resume-note">Resume file at public/assets/resume.pdf</p>
      </div>
    </div>
  );
}
