const canonicalHostname = 'barrymichaeldoyle.com';

export function canonicalRedirectUrl(requestUrl: string): URL | undefined {
  const url = new URL(requestUrl);
  const isWww = url.hostname === `www.${canonicalHostname}`;
  const lastPathSegment = url.pathname.split('/').at(-1) ?? '';
  const needsTrailingSlash =
    url.pathname !== '/' &&
    !url.pathname.endsWith('/') &&
    !lastPathSegment.includes('.');

  if (!isWww && !needsTrailingSlash) {
    return undefined;
  }

  // Only ever rewrite the host for the www variant. Rewriting it unconditionally
  // sent local requests off to the production domain.
  if (isWww) {
    url.hostname = canonicalHostname;
  }
  if (needsTrailingSlash) {
    url.pathname = `${url.pathname}/`;
  }

  return url;
}
