import content from '../content/content.json';

/**
 * Cave-shaped arched gate at the bottom of pages 1–7 leading to the next island stop.
 */
export default function CaveGate({ nextLabel, nextRoute, onNavigate }) {
  if (!nextRoute) return null;

  return (
    <nav className="cave-gate-wrap" aria-label="Next destination">
      <a
        href={nextRoute}
        className="cave-gate"
        onClick={(event) => {
          event.preventDefault();
          onNavigate(nextRoute);
        }}
      >
        <span className="cave-gate__arch" aria-hidden="true">
          <span className="cave-gate__inner" />
        </span>
        <span className="cave-gate__text">
          {content.navigation.nextPrefix} {nextLabel} <span aria-hidden="true">→</span>
        </span>
      </a>
    </nav>
  );
}
