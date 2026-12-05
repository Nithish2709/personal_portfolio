import { resolveEnvLink } from '../utils/envLinks';

/**
 * Renders an external action button whose URL is resolved from .env.
 * If the env variable is missing or marked TODO, renders a clear disabled button.
 */
export default function EnvLinkButton({ linkKey, label, className = 'parchment-btn' }) {
  const { url, isTodo } = resolveEnvLink(linkKey);

  if (isTodo) {
    return (
      <button
        type="button"
        className={`${className} is-disabled`}
        disabled
        title={`Set ${linkKey} URL in .env`}
      >
        {label} (Link coming soon)
      </button>
    );
  }

  return (
    <a
      href={url}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span>{label}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}
