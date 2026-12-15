import { createFileRoute } from '@tanstack/react-router';
import { SITE_URL } from '~/constants';
import { canonicalLink, seo } from '~/lib/seo';
import { CVScreen } from '~/screens/CV/CV';

const url = `${SITE_URL}/cv/`;
const description =
  'The full professional history of Barry Michael Doyle, software engineer in Cape Town. Not currently looking for full-time roles.';

export const Route = createFileRoute('/cv')({
  head: () => ({
    meta: seo({
      title: 'CV | Barry Michael Doyle',
      description,
      url,
    }),
    links: [canonicalLink(url)],
  }),
  component: CVPage,
});

function CVPage() {
  return <CVScreen />;
}
