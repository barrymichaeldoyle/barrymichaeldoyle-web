import { describe, expect, it } from 'vitest';

import { canonicalRedirectUrl } from '../canonicalUrl';

describe('canonicalRedirectUrl', () => {
  it('leaves the canonical host with a trailing slash alone', () => {
    expect(canonicalRedirectUrl('https://barrymichaeldoyle.com/cv/')).toBe(
      undefined
    );
  });

  it('redirects www to the canonical host', () => {
    expect(
      canonicalRedirectUrl('https://www.barrymichaeldoyle.com/cv/')?.href
    ).toBe('https://barrymichaeldoyle.com/cv/');
  });

  it('adds a missing trailing slash', () => {
    expect(canonicalRedirectUrl('https://barrymichaeldoyle.com/cv')?.href).toBe(
      'https://barrymichaeldoyle.com/cv/'
    );
  });

  it('leaves file paths alone', () => {
    expect(canonicalRedirectUrl('https://barrymichaeldoyle.com/rss.xml')).toBe(
      undefined
    );
  });

  it('keeps the host when redirecting a local request', () => {
    expect(canonicalRedirectUrl('http://localhost:5173/cv')?.href).toBe(
      'http://localhost:5173/cv/'
    );
  });
});
