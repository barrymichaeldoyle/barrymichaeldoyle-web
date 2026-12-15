import { Link } from '@tanstack/react-router';
import { Download, Mail } from 'lucide-react';
import { Button } from '~/components/ui/button';
import { links, YEARS_EXPERIENCE } from '~/constants';

import { ExperienceSection } from './Experience';

export function CVScreen() {
  return (
    <>
      <section className="mx-auto w-full max-w-3xl px-2 pt-16 pb-4 text-center">
        <h1 className="text-cyan-400 [text-shadow:0_0_16px_rgba(34,211,238,0.6)]">
          Curriculum Vitae
        </h1>
        <p className="mt-6 text-muted-foreground">
          Barry Michael Doyle &middot; Cape Town, South Africa &middot;{' '}
          {YEARS_EXPERIENCE}+ years of professional experience across fintech,
          healthcare, crypto and investment platforms.
        </p>

        <p className="mx-auto mt-8 max-w-xl rounded-lg border border-cyan-400/40 bg-background-secondary/50 p-4 text-sm text-muted-foreground">
          I&apos;m not currently looking for full-time roles. This page is here
          for reference.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4 print:hidden">
          <PrintButton />
          <Button variant="neon" size="lg" asChild>
            <a href={links.email}>
              <Mail />
              Email Me
            </a>
          </Button>
        </div>
      </section>

      <ExperienceSection />

      <section className="mx-auto w-full max-w-3xl px-2 pt-4 pb-24 text-center print:hidden">
        <p className="text-muted-foreground">
          Interested in what I build rather than where I&apos;ve worked?{' '}
          <Link to="/">Head back home</Link>.
        </p>
      </section>
    </>
  );
}

function PrintButton() {
  return (
    <Button variant="neon" size="lg" onClick={() => window.print()}>
      <Download />
      Download PDF
    </Button>
  );
}
