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
} from './sections';
import { SocialIcon, socials } from './socials';

const sections: Record<ProjectId, () => ReactNode> = {
  howzit: Howzit,
  gpp: GrandPrixPicks,
  sudoku: Sudoku,
  trmnl: TrmnlGames,
  dispatchlet: Dispatchlet,
  reportBuddy: ReportBuddy,
  mealy: Mealy,
  patchPulse: PatchPulse,
};

const bench = [
  {
    name: 'MSW Panel',
    about:
      'Devtools for Mock Service Worker: see your handlers and toggle them on and off.',
  },
  { name: 'Convex Inspect', about: 'A development panel for Convex apps.' },
  {
    name: 'supabase-react-query-codegen',
    about:
      'Generates React Query hooks and TypeScript types from a Supabase database.',
  },
];

export function HomeScreen() {
  return (
    <>
      <NameMark />

      <section className="panel hero" id="top">
        <div className="intro">
          <img
            className="face"
            src={barry}
            alt="Barry Michael Doyle"
            width={800}
            height={800}
            fetchPriority="high"
          />
          <p className="bio">
            <b>Software engineer.</b> Always building something: apps, games and
            open source dev tools.
          </p>
        </div>
        <h1>
          <span>Barry</span> <span>Michael</span> <span>Doyle</span>
        </h1>
        <nav className="links" aria-label="Elsewhere">
          {socials.map(({ name, href, path }) => (
            <a key={name} href={href}>
              <SocialIcon path={path} />
              {name}
            </a>
          ))}
          <a className="fl" href="#flint">
            <img src={flintLogo} alt="" width={137} height={168} />
            Committer at Flint
          </a>
        </nav>
      </section>

      {rankedProjects(activity).map((id) => {
        const Section = sections[id];
        return <Section key={id} />;
      })}

      <Flint />

      <section className="panel rest" id="rest">
        <h2>Also on the bench</h2>
        <ul>
          {bench.map(({ name, about }) => (
            <li key={name}>
              <b>{name}</b>
              <span>{about}</span>
            </li>
          ))}
        </ul>
        <footer>
          <a href={links.twitter}>X</a>
          <a href={links.github}>GitHub</a>
          <a href={links.linkedin}>LinkedIn</a>
          <a href={links.email}>Email</a>
        </footer>
      </section>
    </>
  );
}
