import { BIO, SITE_NAME, SITE_URL, links } from '~/constants';

function personEntityJsonLd() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: SITE_NAME,
    alternateName: 'barrymdoyle',
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/profile.png`,
    jobTitle: 'Software Engineer',
    description: BIO,
    sameAs: [links.github, links.linkedin, links.twitter, links.youtube],
  };
}

export function personJsonLd() {
  return {
    '@context': 'https://schema.org',
    ...personEntityJsonLd(),
  };
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: BIO,
    author: { '@id': `${SITE_URL}/#person` },
  };
}

export function profilePageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#profile-page`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    mainEntity: personEntityJsonLd(),
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };
}
