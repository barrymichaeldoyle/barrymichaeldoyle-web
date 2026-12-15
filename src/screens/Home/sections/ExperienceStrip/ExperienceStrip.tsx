import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { YEARS_EXPERIENCE } from '~/constants';

export function ExperienceStrip() {
  return (
    <section className="px-2 py-16">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 rounded-lg border border-cyan-400/30 bg-background-secondary/40 px-6 py-5 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm text-muted-foreground">
          {YEARS_EXPERIENCE}+ years across fintech, healthcare, crypto and
          investment platforms.
        </p>
        <Link
          to="/cv/"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm whitespace-nowrap"
        >
          See the full CV
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
