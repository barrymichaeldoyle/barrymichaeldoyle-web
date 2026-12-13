import { createFileRoute } from '@tanstack/react-router';
import { SITE_URL } from '~/constants';
import { canonicalLink, seo } from '~/lib/seo';
import { HowzitTermsScreen } from '~/screens/Howzit/Terms';

const url = `${SITE_URL}/howzit/terms/`;

export const Route = createFileRoute('/howzit/terms')({
  head: () => ({
    meta: seo({
      title: 'Howzit terms of use | Barry Michael Doyle',
      description: 'The agreement between you and us when you use Howzit.',
      url,
    }),
    links: [canonicalLink(url)],
  }),
  component: HowzitTermsScreen,
});
