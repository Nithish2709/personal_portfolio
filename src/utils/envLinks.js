import content from '../content/content.json';

/**
 * Resolve a named link from Vite environment variables (.env) first,
 * falling back to content.json's centralized links table.
 */
export function resolveEnvLink(linkKey) {
  const entry = content.links?.[linkKey];
  if (!entry) {
    return { url: '', isTodo: true, envKey: null };
  }

  const rawEnvValue = entry.envKey ? import.meta.env[entry.envKey] : undefined;
  const resolved = (rawEnvValue ?? entry.fallback ?? '').trim();
  const isTodo = !resolved || resolved.toUpperCase().startsWith('TODO');

  return {
    url: isTodo ? '' : resolved,
    isTodo,
    envKey: entry.envKey,
  };
}

/**
 * Resolve an email address from .env / content.json and return a mailto: URL.
 */
export function resolveEnvEmail(linkKey = 'email') {
  const { url, isTodo, envKey } = resolveEnvLink(linkKey);
  if (isTodo) {
    return { email: '', mailto: '', isTodo: true, envKey };
  }
  return {
    email: url,
    mailto: url.startsWith('mailto:') ? url : `mailto:${url}`,
    isTodo: false,
    envKey,
  };
}
