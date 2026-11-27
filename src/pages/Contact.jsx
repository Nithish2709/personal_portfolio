import content from '../content/content.json';

/**
 * Treasure Vault - District 8 (Contact)
 */
export default function Contact() {
  const { site, contact } = content;

  return (
    <div className="page-wrapper page-fade">
      <div className="content-panel">
        <div className="section-header">
          <h1>District 8: Treasure Vault</h1>
          <h2>Get in Touch</h2>
          <p>Contact form, resume download, and social links.</p>
        </div>

        <div style={{ maxWidth: '500px', margin: '0 auto' }}>
          <form
            action={contact.formAction}
            method="POST"
            className="contact-form"
            style={{ marginBottom: '2rem' }}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required />
            </div>
            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>

          <a
            href={contact.resumeUrl}
            className="resume-download"
            target="_blank"
            rel="noopener noreferrer"
          >
            📄 Download Resume (PDF)
          </a>

          <div style={{ marginTop: '2rem' }}>
            <h3 style={{ color: '#00f3ff', fontFamily: "'JetBrains Mono', monospace", marginBottom: '1rem' }}>
              Connect
            </h3>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a
                href={`mailto:${site.email}`}
                style={{
                  display: 'inline-block',
                  background: 'transparent',
                  border: '1px solid #00f3ff',
                  color: '#00f3ff',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '6px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: '600',
                  transition: 'all 150ms ease',
                }}
              >
                Email
              </a>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  background: 'transparent',
                  border: '1px solid #00f3ff',
                  color: '#00f3ff',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '6px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: '600',
                  transition: 'all 150ms ease',
                }}
              >
                GitHub
              </a>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-block',
                  background: 'transparent',
                  border: '1px solid #00f3ff',
                  color: '#00f3ff',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '6px',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: '600',
                  transition: 'all 150ms ease',
                }}
              >
                LinkedIn
              </a>
            </div>
            <p style={{ color: '#6b6b7f', fontSize: '0.85rem', marginTop: '1rem' }}>
              No phone number listed on this site.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
