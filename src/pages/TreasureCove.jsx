import { useEffect, useState } from 'react';
import content from '../content/content.json';
import EnvLinkButton from '../components/EnvLinkButton';
import PageLayout from '../components/PageLayout';
import { resolveEnvEmail, resolveEnvLink } from '../utils/envLinks';

export default function TreasureCove({ onNavigate }) {
  const data = content.contact;
  const { email, mailto, isTodo: isEmailTodo } = resolveEnvEmail(data.emailLinkKey);
  const { url: resumeUrl, isTodo: isResumeTodo } = resolveEnvLink(data.resumeLinkKey);
  const [resumeAvailable, setResumeAvailable] = useState(false);

  // Check whether the static resume PDF actually exists rather than falling back to index.html
  useEffect(() => {
    if (isResumeTodo || !resumeUrl) {
      setResumeAvailable(false);
      return undefined;
    }

    let cancelled = false;
    fetch(resumeUrl, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type') || '';
        const isPdf = res.ok && !contentType.includes('text/html');
        setResumeAvailable(isPdf);
      })
      .catch(() => {
        if (!cancelled) setResumeAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, [resumeUrl, isResumeTodo]);

  return (
    <PageLayout
      number={data.number}
      title={data.title}
      subtitle={data.subtitle}
      theme={data.theme}
      next={null}
      finalBackLabel={content.navigation.backToTheMap}
      onNavigate={onNavigate}
    >
      <div className="contact-grid">
        <section className="section-card contact-card">
          <h2 className="section-card__title">{data.emailLabel}</h2>
          {isEmailTodo ? (
            <button type="button" className="parchment-btn is-disabled" disabled>
              Email coming soon
            </button>
          ) : (
            <a href={mailto} className="parchment-btn">
              {email}
            </a>
          )}
        </section>

        <section className="section-card contact-card">
          <h2 className="section-card__title">Profiles</h2>
          <div className="contact-card__links">
            <EnvLinkButton linkKey={data.githubLinkKey} label={data.githubLabel} />
            <EnvLinkButton linkKey={data.linkedinLinkKey} label={data.linkedinLabel} />
          </div>
        </section>

        <section className="section-card contact-card">
          <h2 className="section-card__title">Resume</h2>
          {resumeAvailable ? (
            <a
              href={resumeUrl}
              className="parchment-btn"
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              {data.resumeLabel}
            </a>
          ) : (
            <button type="button" className="parchment-btn is-disabled" disabled>
              {data.resumeComingSoon}
            </button>
          )}
        </section>
      </div>
    </PageLayout>
  );
}
