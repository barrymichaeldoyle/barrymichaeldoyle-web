import handler, { createServerEntry } from '@tanstack/react-start/server-entry';
import { env } from 'cloudflare:workers';
import { byteRange } from '~/lib/byteRange';
import { canonicalRedirectUrl } from '~/lib/canonicalUrl';
import { movedPageUrl } from '~/lib/movedPages';
import { isRetiredPath } from '~/lib/retiredPaths';

const securityHeaders = {
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'X-XSS-Protection': '1; mode=block',
} as const;

/**
 * Only sent over https. On http://localhost these make the browser upgrade every
 * request to https, which the dev server does not speak, and the HSTS entry then
 * sticks in the browser afterwards.
 */
const httpsOnlyHeaders = {
  'Content-Security-Policy': 'upgrade-insecure-requests',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
} as const;

export default createServerEntry({
  async fetch(request) {
    const isHttps = new URL(request.url).protocol === 'https:';

    const movedUrl = movedPageUrl(new URL(request.url).pathname);
    if (movedUrl) {
      return Response.redirect(movedUrl, isHttps ? 301 : 307);
    }

    const redirectUrl = canonicalRedirectUrl(request.url);
    if (redirectUrl) {
      // 308 is cached by browsers forever, which is what we want in production
      // but makes a bad local redirect impossible to shake off. Locally, keep it
      // temporary so a fix takes effect on the next request.
      return Response.redirect(redirectUrl, isHttps ? 308 : 307);
    }

    // Temporary, so a page that comes back later is not stuck behind a cached
    // redirect.
    const url = new URL(request.url);
    if (isRetiredPath(url.pathname)) {
      return Response.redirect(new URL('/', url), 302);
    }

    const response = url.pathname.startsWith('/videos/')
      ? await byteRange(
          await env.ASSETS.fetch(new Request(url)),
          request.headers.get('Range')
        )
      : await handler.fetch(request);
    const securedResponse = new Response(response.body, response);

    const headers = isHttps
      ? { ...securityHeaders, ...httpsOnlyHeaders }
      : securityHeaders;

    for (const [name, value] of Object.entries(headers)) {
      securedResponse.headers.set(name, value);
    }

    return securedResponse;
  },
});
