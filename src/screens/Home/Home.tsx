import { type ReactNode } from 'react';
import barry from '~/assets/barry.webp';
import flintLogo from '~/assets/flint-logo.svg';
import { links } from '~/constants';
import { activity, rankedProjects } from '~/data/activity';
import { type ProjectId } from '~/data/repos';

import { NameMark } from './NameMark';
import {
  Dispatchlet,
  Flint,
  GrandPrixPicks,
  Howzit,
  Mealy,
  PatchPulse,
  ReportBuddy,
  Sudoku,
  TrmnlGames,
  TrmnlPlugins,
} from './sections';
import { emailPath, outPath, SocialIcon, socials } from './socials';
import { Something } from './Something';

/** The plugins and the games share a rank, with the plugins on top. */
function Trmnl() {
  return (
    <>
      <TrmnlPlugins />
      <TrmnlGames />
    </>
  );
}

const sections: Record<ProjectId, () => ReactNode> = {
  howzit: Howzit,
  gpp: GrandPrixPicks,
  sudoku: Sudoku,
  trmnl: Trmnl,
  dispatchlet: Dispatchlet,
  reportBuddy: ReportBuddy,
  mealy: Mealy,
  patchPulse: PatchPulse,
};

const moreTools = [
  {
    name: 'MSW Panel',
    about:
      'Devtools for Mock Service Worker: see your handlers and toggle them on and off.',
    href: 'https://github.com/barrymichaeldoyle/msw-panel',
  },
  {
    name: 'Convex Inspect',
    about: 'A development panel for Convex apps.',
    href: 'https://github.com/barrymichaeldoyle/convex-inspect',
  },
  {
    name: 'supabase-react-query-codegen',
    about:
      'Generates React Query hooks and TypeScript types from a Supabase database.',
    href: 'https://github.com/barrymichaeldoyle/supabase-react-query-codegen',
  },
];

/** The social links. Rendered twice in the hero; CSS shows one at a time, so
    the tab order follows where they sit at each width. */
function Elsewhere({ className }: { className: string }) {
  return (
    <nav className={`links ${className}`} aria-label="Elsewhere">
      {socials.map(({ name, href, path }) => (
        <a key={name} href={href} aria-label={name}>
          <SocialIcon path={path} />
        </a>
      ))}
    </nav>
  );
}

export function HomeScreen() {
  return (
    <>
      <NameMark />

      <section className="panel hero" id="top">
        <h1>
          <span>Barry</span> <span>Michael</span> <span>Doyle</span>
        </h1>
        {/* Beside the stacked name on phones; `down` takes over when wider. */}
        <Elsewhere className="up" />
        <div className="intro">
          <img
            className="face"
            src={barry}
            alt="Barry Michael Doyle"
            width={320}
            height={320}
            fetchPriority="high"
          />
          <div className="bio">
            <p className="role">Software engineer.</p>
            <p className="what">Apps, games and open source dev tools.</p>
          </div>
          <div className="say">
            <p className="lead">
              Always building<span className="said"> something</span>
            </p>
            <Something />
          </div>
        </div>
        <div className="foot">
          <Elsewhere className="down" />
          <p className="mentions">
            <a className="aw" href="#dispatchlet">
              <svg
                className="cup"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7 3.5h10v5.5a5 5 0 0 1-10 0z" />
                <path d="M7 5.5H5a1.5 1.5 0 0 0-1.5 1.5v.5A3 3 0 0 0 6.5 10.5H7.3" />
                <path d="M17 5.5h2a1.5 1.5 0 0 1 1.5 1.5v.5a3 3 0 0 1-3 3h-.8" />
                <path d="M10.5 14v2.5c0 .8-.6 1.5-1.4 1.8L8 18.8v1.7h8v-1.7l-1.1-.5c-.8-.3-1.4-1-1.4-1.8V14" />
              </svg>
              <span>Buffer Commit Award winner</span>
            </a>
            <a className="fl" href="#flint">
              <img src={flintLogo} alt="" width={137} height={168} />
              <span>Flint committer team</span>
            </a>
          </p>
        </div>
      </section>

      {rankedProjects(activity).map((id) => {
        const Section = sections[id];
        return <Section key={id} />;
      })}

      <Flint />

      <section className="panel rest" id="rest">
        <h2>A few smaller things I&apos;ve made</h2>
        <ul>
          {moreTools.map(({ name, about, href }) => (
            <li key={name}>
              <a href={href}>
                <b>{name}</b>
                <span>{about}</span>
                <SocialIcon path={outPath} />
              </a>
            </li>
          ))}
        </ul>
        <footer>
          {socials.map(({ name, href, path }) => (
            <a key={name} href={href} aria-label={name}>
              <SocialIcon path={path} />
            </a>
          ))}
          <a href={links.email} aria-label="Email">
            <SocialIcon path={emailPath} />
          </a>
        </footer>
      </section>
    </>
  );
}
