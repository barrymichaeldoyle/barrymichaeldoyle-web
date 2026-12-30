import { createFileRoute } from '@tanstack/react-router';
import { SITE_URL } from '~/constants';
import { canonicalLink, seo } from '~/lib/seo';
import { BonkScreen } from '~/screens/Bonk/Bonk';

const url = `${SITE_URL}/bonk/`;

export const Route = createFileRoute('/bonk/')({
  head: () => ({
    meta: seo({
      title: 'Chess Boxing: Bonk’s Gambit | Barry Michael Doyle',
      description:
        'Chess, with a concussion. Play chess, pick a card, get punched.',
      url,
    }),
    links: [canonicalLink(url)],
  }),
  component: BonkScreen,
});
