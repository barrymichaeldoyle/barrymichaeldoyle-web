import { createFileRoute } from '@tanstack/react-router';
import { SITE_URL } from '~/constants';
import { canonicalLink, seo } from '~/lib/seo';
import { HowzitScreen } from '~/screens/Howzit/Howzit';

const url = `${SITE_URL}/howzit/`;

export const Route = createFileRoute('/howzit/')({
  head: () => ({
    meta: seo({
      title: 'Howzit: Health Coach | Barry Michael Doyle',
      description:
        'An AI health coach for iPhone. Log food and training by talking, and plan the next day.',
      url,
    }),
    links: [canonicalLink(url)],
  }),
  component: HowzitScreen,
});
