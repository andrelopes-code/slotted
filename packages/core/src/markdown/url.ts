/**
 * The URL, or `null` when its scheme is not in the list. A URL with no scheme
 * — a path, a query, a fragment — is relative and always kept.
 *
 * The scheme is read after removing ASCII control characters and whitespace,
 * because a browser removes them too: `java\tscript:` runs as `javascript:`.
 * A colon after the first `/`, `?` or `#` belongs to the path, not a scheme.
 */
export function safeUrl(url: string, protocols: readonly string[]): string | null {
  const value = url.trim();
  // eslint-disable-next-line no-control-regex
  const probe = value.replace(/[\u0000- \u007f-\u009f]/g, '');
  const colon = probe.indexOf(':');
  if (colon === -1) return value;
  const boundary = probe.search(/[/?#]/);
  if (boundary !== -1 && boundary < colon) return value;
  const scheme = probe.slice(0, colon).toLowerCase();
  return protocols.includes(scheme) ? value : null;
}

/** An absolute web address, or one relative to the protocol: it leaves the application. */
export function isExternalUrl(href: string): boolean {
  return /^(?:https?:)?\/\//i.test(href.trim());
}
