import { createFileRoute } from '@tanstack/react-router';
import { SITE_URL } from '~/constants';
import { canonicalLink, seo } from '~/lib/seo';
import { HowzitPrivacyScreen } from '~/screens/Howzit/Privacy';

const url = `${SITE_URL}/howzit/privacy/`;

export const Route = createFileRoute('/howzit/privacy')({
  head: () => ({
    meta: seo({
      title: 'Howzit privacy policy | Barry Michael Doyle',
      description:
        'What Howzit collects, why, who processes it and how to get it deleted.',
      url,
    }),
    links: [canonicalLink(url)],
  }),
  component: HowzitPrivacyScreen,
});
