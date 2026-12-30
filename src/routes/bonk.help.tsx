import { createFileRoute } from '@tanstack/react-router';
import { SITE_URL } from '~/constants';
import { canonicalLink, seo } from '~/lib/seo';
import { BonkHelpScreen } from '~/screens/Bonk/Help';

const url = `${SITE_URL}/bonk/help/`;

export const Route = createFileRoute('/bonk/help')({
  head: () => ({
    meta: seo({
      title: 'Chess Boxing help | Barry Michael Doyle',
      description:
        'Answers about friend codes, adverts, reminders and moving to a new phone.',
      url,
    }),
    links: [canonicalLink(url)],
  }),
  component: BonkHelpScreen,
});
