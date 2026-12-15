import { createFileRoute } from '@tanstack/react-router';
import { JsonLd } from '~/components/JsonLd';
import { OG_IMAGE, SITE_URL } from '~/constants';
import { serviceJsonLd } from '~/lib/jsonLd';
import { canonicalLink, seo } from '~/lib/seo';
import { WorkWithMeScreen } from '~/screens/WorkWithMe/WorkWithMe';

const url = `${SITE_URL}/work-with-me/`;
const description =
  'I have a full-time job I love, but I take on small, well-scoped projects on weekends: landing pages, event apps, wedding sites, QR menus. Fixed scope, fixed price, real end date.';

export const Route = createFileRoute('/work-with-me')({
  head: () => ({
    meta: seo({
      title: 'Work With Me | Barry Michael Doyle',
      description,
      image: OG_IMAGE,
      url,
      keywords:
        'weekend projects, freelance web developer cape town, landing page, wedding website, event app',
    }),
    links: [canonicalLink(url)],
  }),
  component: WorkWithMePage,
});

function WorkWithMePage() {
  return (
    <>
      <JsonLd data={serviceJsonLd()} />
      <WorkWithMeScreen />
    </>
  );
}
