import { Link } from '@tanstack/react-router';
import { LazyProfileCard } from '~/components/lazy/LazyProfileCard';
import { links, sections, YEARS_EXPERIENCE } from '~/constants';

export function AboutSection() {
  return (
    <section
      id={sections.about}
      className="mx-auto flex w-full max-w-250 flex-col gap-12 py-36 md:flex-row md:gap-8"
    >
      <div className="flex flex-2 flex-col gap-4 px-2">
        <Link to={`#${sections.about}` as string} data-slot="button">
          <h2 className="pb-2 text-center text-cyan-400 md:text-left">About</h2>
        </Link>
        <p>
          Hey, I&apos;m Barry! I&apos;m a software engineer in Cape Town with
          over {YEARS_EXPERIENCE} years of experience building web and mobile
          products across fintech, healthcare and crypto. By day I&apos;m a
          Staff Engineer at{' '}
          <a
            href="https://www.valr.com/en/invite/VAVCTUC7"
            target="_blank"
            rel="noopener noreferrer"
          >
            VALR
          </a>
          , one of Africa&apos;s leading cryptocurrency exchanges.
        </p>
        <p>
          Nights and weekends, I build things for fun: side projects like{' '}
          <a
            href="https://grandprixpicks.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Grand Prix Picks
          </a>{' '}
          and <Link to="/sudoku/">Offline Sudoku</Link>, and open source dev
          tools like{' '}
          <a href={links.patchPulse} target="_blank" rel="noopener noreferrer">
            Patch Pulse
          </a>{' '}
          and{' '}
          <a
            href="https://www.flint.fyi/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Flint
          </a>
          .
        </p>
        <p>
          I&apos;m happily employed full time and not job hunting. But if you
          need a small, well-scoped project built, like a landing page, event
          app, wedding site or QR menu,{' '}
          <a href={links.email}>drop me an email</a> and I might be able to
          help, or point you to someone great who can.
        </p>
        <p>
          I share what I learn through my{' '}
          <a href={links.youtube} target="_blank" rel="noopener noreferrer">
            YouTube
          </a>{' '}
          channel, on{' '}
          <a href={links.twitter} target="_blank" rel="noopener noreferrer">
            X
          </a>
          , and live-code side projects on{' '}
          <a href={links.twitch} target="_blank" rel="noopener noreferrer">
            Twitch
          </a>
          .
        </p>
      </div>
      <div className="flex justify-center">
        <LazyProfileCard />
      </div>
    </section>
  );
}
