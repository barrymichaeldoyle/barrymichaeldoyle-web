import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { Button } from '~/components/ui/button';

/**
 * Deliberately small. This is an aside, not the main pitch - the pitch lives on
 * /work-with-me.
 */
export function WeekendProjectsSection() {
  return (
    <section className="px-2 py-16">
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 rounded-lg border-2 border-cyan-400/40 bg-background-secondary/40 px-6 py-8 text-center">
        <h2 className="text-2xl text-cyan-400">Need something small built?</h2>
        <p className="max-w-xl text-muted-foreground">
          I&apos;m not for hire in the traditional sense, but I take on small
          projects with a clear scope and a real end date on weekends. If
          it&apos;s not a fit for me, I probably know someone great who can
          help.
        </p>
        <Button variant="neon" size="lg" asChild>
          <Link to="/work-with-me/">
            See what I take on
            <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
