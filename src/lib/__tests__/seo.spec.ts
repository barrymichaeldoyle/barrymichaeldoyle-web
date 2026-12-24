import { describe, expect, it } from 'vitest';
import { canonicalRedirectUrl } from '~/lib/canonicalUrl';
import { personJsonLd, profilePageJsonLd } from '~/lib/jsonLd';
import { seo } from '~/lib/seo';

describe('canonical URLs', () => {
  it.each([
    [
      'https://www.barrymichaeldoyle.com/howzit/privacy?ref=test',
      'https://barrymichaeldoyle.com/howzit/privacy/?ref=test',
    ],
    [
      'https://barrymichaeldoyle.com/sudoku',
      'https://barrymichaeldoyle.com/sudoku/',
    ],
  ])('normalizes %s in one redirect', (input, expected) => {
    expect(canonicalRedirectUrl(input)?.toString()).toBe(expected);
  });

  it.each([
    'https://barrymichaeldoyle.com/',
    'https://barrymichaeldoyle.com/howzit/',
    'https://barrymichaeldoyle.com/sitemap.xml',
  ])('does not redirect canonical URL %s', (input) => {
    expect(canonicalRedirectUrl(input)).toBeUndefined();
  });
});

describe('SEO metadata', () => {
  it('uses property attributes for Open Graph metadata', () => {
    const tags = seo({
      title: 'Example',
      description: 'Description',
      image: 'https://barrymichaeldoyle.com/og.png',
    });

    const openGraphTags = tags.filter(
      (tag) => 'property' in tag && tag.property?.startsWith('og:')
    );

    expect(openGraphTags).toHaveLength(6);
    expect(
      tags.some((tag) => 'name' in tag && tag.name?.startsWith('og:'))
    ).toBe(false);
  });

  it('describes Barry as a person without naming an employer or a place', () => {
    expect(profilePageJsonLd()).toMatchObject({
      '@type': 'ProfilePage',
      mainEntity: { '@type': 'Person', name: 'Barry Michael Doyle' },
    });

    const person = personJsonLd();
    expect(person).not.toHaveProperty('worksFor');
    expect(person).not.toHaveProperty('address');
  });
});
