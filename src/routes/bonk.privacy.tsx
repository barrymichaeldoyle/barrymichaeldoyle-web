import { createFileRoute } from '@tanstack/react-router';
import { SITE_URL } from '~/constants';
import { canonicalLink, seo } from '~/lib/seo';
import { BonkPrivacyScreen } from '~/screens/Bonk/Privacy';

const url = `${SITE_URL}/bonk/privacy/`;

export const Route = createFileRoute('/bonk/privacy')({
  head: () => ({
    meta: seo({
      title: 'Chess Boxing privacy policy | Barry Michael Doyle',
      description:
        'What Chess Boxing: Bonk’s Gambit sends over the internet, and why.',
      url,
    }),
    links: [canonicalLink(url)],
  }),
  component: BonkPrivacyScreen,
});
