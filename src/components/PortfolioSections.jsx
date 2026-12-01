import { useState } from 'react';
import { PROJECTS_DATA } from '../constants/waypointData';

/**
 * Portfolio Content Sections:
 * - About Me (Captain's Log)
 * - Projects (Chartered Expeditions)
 * - Skills & Arsenal
 * - Contact & Message in a Bottle
 */
export default function PortfolioSections() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <div className="portfolio-scroll-wrapper">
      {/* SECTION 1: ABOUT (Captain's Journal) */}
      <section id="about" className="portfolio-parchment-section">
        <div className="section-scroll-container">
          <div className="journal-header">
            <span className="log-stamp">EXPEDITION LOG #01</span>
            <h2 className="section-title">THE EXPLORER'S TALE</h2>
            <p className="section-subtitle">Nithish K · AI & Data Science Scholar</p>
          </div>

          <div className="journal-grid">
            <div className="journal-bio">
              <p className="journal-lead">
                I navigate through uncharted seas of unstructured data, training machine learning models
                and engineering generative AI tools that solve concrete problems.
              </p>
              <p>
                Currently pursuing B.Tech in Artificial Intelligence & Data Science at Sri Eshwar College of Engineering,
                Tamil Nadu. From computer vision anomaly detection to vector retrieval RAG agents, I enjoy bringing
                complex systems to life through hands-on development.
              </p>
              <div className="journal-highlights">
                <div className="highlight-item">
                  <span className="h-val">8.02</span>
                  <span className="h-label">B.Tech CGPA</span>
                </div>
                <div className="highlight-item">
                  <span className="h-val">#2</span>
                  <span className="h-label">Class Rank</span>
                </div>
                <div className="highlight-item">
                  <span className="h-val">700+</span>
                  <span className="h-label">LeetCode</span>
                </div>
                <div className="highlight-item">
                  <span className="h-val">1100+</span>
                  <span className="h-label">Skillrack</span>
                </div>
              </div>
            </div>

            <div className="journal-sidebar">
              <div className="journal-card">
                <h3>📜 Academic Milestones</h3>
                <ul>
                  <li><strong>B.Tech AI & DS:</strong> Sri Eshwar College (2024–2028)</li>
                  <li><strong>Higher Secondary (HSC):</strong> 83.17%</li>
                  <li><strong>Secondary School (SSLC):</strong> 78.80%</li>
                </ul>
              </div>
              <div className="journal-card">
                <h3>⚔ Core Competencies</h3>
                <p>Machine Learning, Deep Learning (PyTorch, YOLOv8), RAG & Vector Databases (ChromaDB), Full-Stack Web Development, Data Visualization.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: FEATURED PROJECTS (Chartered Expeditions) */}
      <section id="projects" className="portfolio-parchment-section">
        <div className="section-scroll-container">
          <div className="journal-header">
            <span className="log-stamp">CHARTERED EXPEDITIONS</span>
            <h2 className="section-title">FEATURED PROJECTS</h2>
            <p className="section-subtitle">Real-world AI tools, predictive models, and software systems</p>
          </div>

          <div className="projects-parchment-grid">
            {PROJECTS_DATA.map((proj, idx) => (
              <article key={proj.id} className="project-map-card">
                <div className="card-top-marker">
                  <span className="marker-dot">●</span>
                  <span className="marker-tag">Waypoint {idx + 1}</span>
                </div>
                <h3 className="project-title">{proj.name}</h3>
                <h4 className="project-tagline">{proj.tagline}</h4>
                <p className="project-desc">{proj.description}</p>
                <div className="project-tags-row">
                  {proj.tags.map((tag) => (
                    <span key={tag} className="tag-badge">{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={proj.link} target="_blank" rel="noopener noreferrer" className="parchment-link-btn">
                    View Project &rarr;
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: SKILLS ARSENAL */}
      <section id="skills" className="portfolio-parchment-section">
        <div className="section-scroll-container">
          <div className="journal-header">
            <span className="log-stamp">CAPTAIN'S ARSENAL</span>
            <h2 className="section-title">TOOLS OF THE TRADE</h2>
            <p className="section-subtitle">Categorized technologies and frameworks used in production</p>
          </div>

          <div className="skills-categorized-grid">
            <div className="skill-category-box">
              <h3>Programming Languages</h3>
              <div className="tags-cluster">
                <span>Python</span><span>Java</span><span>SQL</span><span>JavaScript</span><span>C/C++</span><span>DSA</span>
              </div>
            </div>
            <div className="skill-category-box">
              <h3>AI & Deep Learning</h3>
              <div className="tags-cluster">
                <span>PyTorch</span><span>YOLOv8</span><span>scikit-learn</span><span>OpenCV</span><span>CNNs</span><span>Time Series</span>
              </div>
            </div>
            <div className="skill-category-box">
              <h3>LLMs & Generative AI</h3>
              <div className="tags-cluster">
                <span>RAG</span><span>LangChain</span><span>ChromaDB</span><span>Gemini API</span><span>Hugging Face</span><span>MCP</span>
              </div>
            </div>
            <div className="skill-category-box">
              <h3>Web & Backend</h3>
              <div className="tags-cluster">
                <span>React.js</span><span>Node.js</span><span>Express.js</span><span>Flask</span><span>Streamlit</span><span>REST APIs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: CONTACT & MESSAGE IN A BOTTLE */}
      <section id="contact" className="portfolio-parchment-section">
        <div className="section-scroll-container">
          <div className="journal-header">
            <span className="log-stamp">COVE OF CONTACT</span>
            <h2 className="section-title">MESSAGE IN A BOTTLE</h2>
            <p className="section-subtitle">Cast a message across the seas or recruit for upcoming ventures</p>
          </div>

          <div className="contact-grid">
            <form className="parchment-contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="Captain / Recruiter / Collaborator"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Return Dispatch (Email)</label>
                <input
                  id="email"
                  type="email"
                  required
                  placeholder="your.email@expedition.org"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Expedition Dispatch (Message)</label>
                <textarea
                  id="message"
                  rows="4"
                  required
                  placeholder="Share details about your mission, project, or role..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button type="submit" className="dispatch-btn">
                Cast Bottle into Sea &rarr;
              </button>

              {sent && (
                <div className="bottle-sent-alert">
                  🌊 Your dispatch has been bottled and sent across the waves!
                </div>
              )}
            </form>

            <div className="contact-social-card">
              <h3>Anchor Points</h3>
              <p>Connect across the digital oceans:</p>
              <div className="social-links-list">
                <a href="mailto:Nithish.k2024aids@sece.ac.in" className="social-item">
                  <span className="s-icon">✉</span>
                  <span>Nithish.k2024aids@sece.ac.in</span>
                </a>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-item">
                  <span className="s-icon">⚓</span>
                  <span>GitHub Profile</span>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-item">
                  <span className="s-icon">🧭</span>
                  <span>LinkedIn Network</span>
                </a>
              </div>

              <div className="resume-download-box">
                <h4>Expedition Credentials</h4>
                <a href="/assets/resume.pdf" download className="resume-download-btn">
                  📄 Download Official Resume (PDF)
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
