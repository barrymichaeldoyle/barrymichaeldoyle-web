import heroFont from '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2?url';
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from '@tanstack/react-router';
import { type ReactNode } from 'react';
import { PostHogInit } from '~/components/analytics/PostHogInit';
import { NotFound } from '~/components/NotFound';
import { BIO, OG_IMAGE, SITE_NAME, SITE_URL } from '~/constants';
import { seo } from '~/lib/seo';
import appCss from '~/styles/app.css?url';

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#062436' },
      ...seo({
        title: SITE_NAME,
        description: BIO,
        image: OG_IMAGE,
        url: SITE_URL,
      }),
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      // The hero's typeface, fetched alongside the stylesheet rather than after it.
      {
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href: heroFont,
        crossOrigin: 'anonymous',
      },
      { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFound,
});

function RootComponent() {
  return (
    <RootDocument>
      <Outlet />
    </RootDocument>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <PostHogInit />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Scripts />
      </body>
    </html>
  );
}
