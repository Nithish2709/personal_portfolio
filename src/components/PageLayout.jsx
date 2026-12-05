import usePrefersReducedMotion from '../utils/usePrefersReducedMotion';
import BackToMap from './BackToMap';
import CaveGate from './CaveGate';

/**
 * Shared parchment-panel page shell with location-themed background,
 * top BackToMap button, numbered title + accent subtitle, and bottom CaveGate
 * (or final Back to the Map button when next is omitted).
 */
export default function PageLayout({
  number,
  title,
  subtitle,
  theme = 'shipwreck',
  next,
  onNavigate,
  finalBackLabel,
  children,
}) {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div className={`section-page theme-${theme} ${reducedMotion ? 'reduced-motion' : ''}`}>
      <div className="section-page__backdrop" aria-hidden="true" />
      <div className="section-page__container">
        <div className="section-page__top">
          <BackToMap onNavigate={onNavigate} />
        </div>

        <article className="parchment-panel">
          <header className="parchment-panel__header">
            <h1 className="parchment-panel__title">
              {number}. {title}
            </h1>
            <p className="parchment-panel__subtitle">{subtitle}</p>
          </header>

          <div className="parchment-panel__body">{children}</div>
        </article>

        <footer className="section-page__footer">
          {next ? (
            <CaveGate
              nextLabel={next.label}
              nextRoute={next.route}
              onNavigate={onNavigate}
            />
          ) : (
            <BackToMap onNavigate={onNavigate} label={finalBackLabel} />
          )}
        </footer>
      </div>
    </div>
  );
}
