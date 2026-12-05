import content from '../content/content.json';

export default function BackToMap({ onNavigate, label }) {
  const buttonLabel = label || content.navigation.backToMap;

  return (
    <a
      href="/"
      className="back-to-map"
      onClick={(event) => {
        event.preventDefault();
        onNavigate('/');
      }}
    >
      <span aria-hidden="true">←</span>
      <span>{buttonLabel}</span>
    </a>
  );
}
