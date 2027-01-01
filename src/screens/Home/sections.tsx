import { Link } from '@tanstack/react-router';
import { type CSSProperties } from 'react';
import boilerRoom from '~/assets/boiler_room.png';
import bonkChess from '~/assets/bonk-chess.webp';
import bonkIcon from '~/assets/bonk-icon.webp';
import bonkVideoPoster from '~/assets/bonk-video-poster.jpg';
import bufferCommit from '~/assets/buffer-commit-lockup.svg';
import cafeteriaDepths from '~/assets/cafeteria_depths.png';
import deskCrawler from '~/assets/dc-screen.webp';
import deepSea from '~/assets/deep_sea.png';
import dispatchletRunPhone from '~/assets/dispatchlet-run-phone.webp';
import dispatchletRun from '~/assets/dispatchlet-run.webp';
import dispatchletWordmark from '~/assets/dispatchlet-wordmark.svg';
import flintLogo from '~/assets/flint-logo.svg';
import gppBoard from '~/assets/gpp-board.webp';
import gppCar from '~/assets/gpp-car.webp';
import harbourPier from '~/assets/harbour_pier.png';
import howzitCoach from '~/assets/howzit-coach.webp';
import howzitIcon from '~/assets/howzit-icon.webp';
import howzitPhoto from '~/assets/howzit-photo.webp';
import howzitProgress from '~/assets/howzit-progress.webp';
import howzitToday from '~/assets/howzit-today.webp';
import howzitWatch from '~/assets/howzit-watch.webp';
import idleAngler from '~/assets/ia-screen.webp';
import mealyMark from '~/assets/mealy-mark.svg';
import mealyWeek from '~/assets/mealy-week.webp';
import millpond from '~/assets/millpond.png';
import officeCubicles from '~/assets/office_cubicles.png';
import patchPulseLogo from '~/assets/pp-logo.svg';
import reportBuddyEditor from '~/assets/rb-editor.webp';
import reportBuddyIcon from '~/assets/rb-icon.webp';
import riverBend from '~/assets/river_bend.png';
import sudokuHeaderSmall from '~/assets/sudoku-header-1000.webp';
import sudokuHeader from '~/assets/sudoku-header.webp';
import trmnlGamesIcon from '~/assets/trmnl-games-icon.svg';
import trmnlLogo from '~/assets/trmnl-logo.svg';
import vault from '~/assets/vault.png';
import { StoreBadges } from '~/components/StoreBadges';
import { links } from '~/constants';
import {
  FLINT_REPO,
  projectRepos,
  TRMNL_USER_ID,
  type ProjectId,
} from '~/data/repos';
import { trmnlPlugins } from '~/data/trmnl';

import { GppMark } from './GppMark';
import { PodiumHelmet } from './PodiumHelmet';
import { SocialIcon, socials } from './socials';

const githubPath = socials.find(({ name }) => name === 'GitHub')!.path;

/** A link to a project's code: the GitHub logo and the word. */
function SourceLink({ href }: { href: string }) {
  return (
    <a className="src" href={href}>
      <SocialIcon path={githubPath} />
      Source
    </a>
  );
}

function sourceUrl(id: ProjectId) {
  return `https://github.com/${projectRepos[id]}`;
}

/** A phone screenshot. They all share one size. */
function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      width={506}
      height={1100}
      loading="lazy"
      decoding="async"
    />
  );
}

/** Barry's pick for the top of the page, above the ranked projects. */
export function ChessBoxing() {
  return (
    <section className="panel cb" id="chess-boxing">
      <div className="hd">
        <div className="brand">
          <img src={bonkIcon} alt="" width={256} height={256} />
          Chess Boxing: Rooks &amp; Hooks
        </div>
        <span className="src closed">Closed source</span>
      </div>
      <div className="in">
        <div className="say">
          <h2>
            <span>This is chess.</span>{' '}
            <span>
              This is <em>also</em> chess.
            </span>
          </h2>
          <p className="lead">
            Play chess until the bell rings, pick a card, then get punched. Win
            by checkmate or by knockout.
          </p>
          <div className="facts">
            <a className="go" href="https://chessbox.ing/">
              See the game
            </a>
            <span>Coming soon to iPhone and Android.</span>
          </div>
        </div>
        <div className="shots">
          <img
            src={bonkChess}
            alt="A chess board partly hidden by black eyes, with some pieces turned into question marks"
            width={540}
            height={960}
            decoding="async"
          />
          <video
            src="/videos/chess-boxing.mp4"
            poster={bonkVideoPoster}
            width={720}
            height={1280}
            controls
            playsInline
            preload="none"
            aria-label="Chess Boxing trailer, 22 seconds: a chess move, a bell, then a knockout"
          />
        </div>
      </div>
    </section>
  );
}

export function Howzit() {
  return (
    <section className="panel howzit" id="howzit">
      <div className="hd">
        <div className="brand">
          <img src={howzitIcon} alt="" width={256} height={256} />
          Howzit: Health Coach
        </div>
        <SourceLink href={sourceUrl('howzit')} />
      </div>
      <h2>
        <span>
          Tell it what you <em>ate</em>.
        </span>{' '}
        <span>It does the counting.</span>
      </h2>
      <p className="lead">
        A health coach you talk to. It logs your food and training and helps you
        plan tomorrow.
      </p>
      <div className="facts">
        <Link className="go" to="/howzit/">
          About Howzit
        </Link>
      </div>
      <p className="status">
        In closed testing. Coming soon to iOS and Android.
      </p>
      <div className="screens">
        <Phone src={howzitToday} alt="Howzit's Today screen" />
        <Phone src={howzitCoach} alt="Chatting with the Howzit coach" />
        <Phone src={howzitPhoto} alt="Logging a meal from a photo" />
        <Phone src={howzitProgress} alt="Howzit's Progress screen" />
        <img
          className="watch"
          src={howzitWatch}
          alt="Howzit on Apple Watch"
          width={416}
          height={496}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}

const exampleTopFive = [
  { driver: 'NOR', team: '#f47600' },
  { driver: 'PIA', team: '#f47600', chin: true },
  { driver: 'ANT', team: '#00d7b6', chin: true },
  { driver: 'RUS', team: '#00d7b6' },
  { driver: 'VER', team: '#4781d7' },
];

export function GrandPrixPicks() {
  return (
    <section className="panel gpp" id="gpp">
      <div className="hd">
        <div className="brand">
          <GppMark />
          Grand Prix Picks
        </div>
        <SourceLink href={sourceUrl('gpp')} />
      </div>
      <h2>
        <span>Predict the</span> <span>F1 Top 5</span>
      </h2>
      <p className="eg">An example top five</p>
      <ol className="podium">
        {exampleTopFive.map(({ driver, team, chin }, index) => (
          <li key={driver}>
            <PodiumHelmet fill={team} chin={chin} />
            <div style={{ '--t': team } as CSSProperties}>
              <small>{index + 1}</small>
              <b>{driver}</b>
            </div>
          </li>
        ))}
      </ol>
      <div className="phones">
        <Phone src={gppBoard} alt="The Grand Prix Picks leaderboard" />
        <Phone
          src={gppCar}
          alt="Choosing car colours in the Grand Prix Picks app"
        />
      </div>
      <div className="facts">
        <a className="go" href="https://grandprixpicks.com">
          Play it
        </a>
        <StoreBadges appStore={links.gppAppStore} />
        <span>Android in beta.</span>
      </div>
      <div className="kerb" aria-hidden="true" />
    </section>
  );
}

export function Sudoku() {
  return (
    <section className="panel sudoku" id="sudoku">
      <div className="hd">
        <h2>sudoku</h2>
        <SourceLink href={sourceUrl('sudoku')} />
      </div>
      <p className="lead">
        <span>Classic puzzles.</span> <span>Works offline.</span>{' '}
        <span>No ads while you solve.</span>
      </p>
      <div className="facts">
        <StoreBadges
          appStore={links.sudokuAppStore}
          playStore={links.sudokuPlayStore}
        />
      </div>
      <div className="art">
        <img
          src={sudokuHeader}
          srcSet={`${sudokuHeaderSmall} 1000w, ${sudokuHeader} 2000w`}
          sizes="(max-width: 600px) 170vw, 100vw"
          alt="A black cat lying across an open Sudoku book, beside a coffee mug and a red pencil"
          width={2000}
          height={857}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}

/** The two games, each with its own screen, scenery and way in. */
const trmnlGames = [
  {
    name: 'Desk Crawler',
    about:
      'An office RPG. Your hero fights its way down five office floors, finds loot and climbs the weekly rankings.',
    href: 'https://trmnlgames.com/games/desk-crawler',
    screen: deskCrawler,
    alt: "Desk Crawler on a TRMNL e-ink display: a pixel-art hero fighting a Cable Serpent in the Server Room, above a log of the day's events",
    strips: [officeCubicles, cafeteriaDepths, boilerRoom, vault],
  },
  {
    name: 'Idle Angler',
    about:
      'A fishing game. Your angler casts every quarter hour, fills a logbook of species and saves for the gear that opens new water.',
    href: 'https://trmnlgames.com/games/idle-angler',
    screen: idleAngler,
    alt: "Idle Angler on a TRMNL e-ink display: an angler casting at River Bend at dusk, above the day's catches and the week's rankings",
    strips: [riverBend, millpond, harbourPier, deepSea],
  },
];

/** The TRMNL account's recipe list, which shows every published plugin. */
const trmnlRecipesUrl = `https://trmnl.com/recipes?user_id=${TRMNL_USER_ID}`;

export function TrmnlPlugins() {
  return (
    <section className="panel tp" id="trmnl-plugins">
      <div className="hd">
        <img
          className="logo"
          src={trmnlLogo}
          alt="TRMNL"
          width={216}
          height={45}
          loading="lazy"
        />
        <SourceLink href="https://github.com/barrymichaeldoyle/trmnl-plugins" />
      </div>
      <div className="in">
        <div className="say">
          <h2>Plugins for the e-ink screen on your desk.</h2>
          <p className="lead">
            TRMNL is an e-ink display for the things you want to see at a
            glance. These are the plugins I&apos;ve published for it.
          </p>
          <div className="facts">
            <a className="go" href={trmnlRecipesUrl}>
              See them on TRMNL
            </a>
          </div>
        </div>
        <ul className="plugins">
          {trmnlPlugins.map((plugin) => (
            <li key={plugin.id}>
              <a href={plugin.url}>
                <img
                  src={plugin.screenshot}
                  alt=""
                  width={800}
                  height={480}
                  loading="lazy"
                  decoding="async"
                />
                <strong>{plugin.name}</strong>
                <span>{plugin.description}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function TrmnlGames() {
  return (
    <section className="panel trmnl" id="trmnl">
      <div className="hd mid">
        <div className="brand">
          <img src={trmnlGamesIcon} alt="" width={16} height={16} />
          TRMNL Games
        </div>
        <SourceLink href={sourceUrl('trmnl')} />
      </div>
      <h2>Games that play themselves on your TRMNL.</h2>
      <p className="lead">
        Every fifteen minutes, day and night, each game takes a turn and your{' '}
        <span className="nb">e-ink</span> screen shows what happened.
      </p>
      <div className="games">
        {trmnlGames.map(({ name, about, href, screen, alt, strips }) => (
          <article className="game" key={name}>
            <div className="device">
              <img
                src={screen}
                alt={alt}
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="floors" aria-hidden="true">
              {strips.map((strip) => (
                <img
                  key={strip}
                  src={strip}
                  alt=""
                  width={152}
                  height={40}
                  loading="lazy"
                />
              ))}
            </div>
            <h3>{name}</h3>
            <p>{about}</p>
            <a className="go" href={href}>
              Play {name}
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

const bufferPath =
  'M1.371 5.476L11.943 0l10.686 5.476-10.686 5.495zm3.36 4.81l7.212 3.547 7.288-3.547 3.398 1.655-10.686 5.202L1.371 11.94zm0 6.171l7.212 3.911 7.288-3.91 3.398 1.815L11.943 24 1.371 18.273z';

export function Dispatchlet() {
  return (
    <section className="panel disp" id="dispatchlet">
      <div className="top">
        <div className="hd">
          <img
            className="brand"
            src={dispatchletWordmark}
            alt="Dispatchlet"
            width={100}
            height={24}
          />
          <SourceLink href={sourceUrl('dispatchlet')} />
        </div>
        <a
          className="award"
          href="https://buffer.com/resources/buffer-commit-winners-2026/"
        >
          <img src={bufferCommit} alt="Buffer Commit" width={83} height={35} />
          <svg
            className="cup"
            width="22"
            height="22"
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
          <span>
            <b>Commit Award winner</b>One of 16 apps Buffer picked
          </span>
        </a>
      </div>
      <h2>
        Finds stories on your topic and writes your{' '}
        <span className="buffer">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d={bufferPath} />
          </svg>
          Buffer
        </span>{' '}
        posts.
      </h2>
      <div className="run">
        {/* The same run. On a phone its four columns are stacked and pan
            slowly inside a phone frame. */}
        <picture>
          <source
            media="(max-width: 1000px)"
            srcSet={dispatchletRunPhone}
            width={700}
            height={2764}
          />
          <img
            src={dispatchletRun}
            alt="One morning's run for an example bike shop: five stories found, two skipped, six posts written for X and LinkedIn, and three drafts waiting in Buffer for approval"
            width={2192}
            height={1040}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
      <div className="facts">
        <a className="go" href="https://dispatchlet.com">
          Try Dispatchlet
        </a>
      </div>
    </section>
  );
}

export function ReportBuddy() {
  return (
    <section className="panel rb" id="report-buddy">
      <div className="hd mid">
        <div className="brand">
          <img src={reportBuddyIcon} alt="" width={512} height={512} />
          Report Buddy
        </div>
        <span className="src closed">Closed source</span>
      </div>
      <h2>
        From raw test scores to a <em>neuropsychological report</em>.
      </h2>
      <p className="lead">
        Enter the test results and it drafts the report, ready for you to edit.
      </p>
      <div className="facts">
        <a className="go" href="https://report-buddy.com">
          Visit Report Buddy
        </a>
        <span>For neuropsychologists. I&apos;m a co-founder.</span>
      </div>
      <div className="win">
        <img
          src={reportBuddyEditor}
          alt="The Report Buddy editor with a drafted report for a sample patient"
          width={1920}
          height={1245}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}

export function Mealy() {
  return (
    <section className="panel mealy" id="mealy">
      <div className="hd">
        <div className="brand">
          <img src={mealyMark} alt="" width={34} height={34} />
          Mealy
        </div>
        <SourceLink href={sourceUrl('mealy')} />
      </div>
      <div className="wrap">
        <div>
          <h2>Dinner, sorted for the week.</h2>
          <p className="lead">
            Save your recipes and plan the week&apos;s dinners. Mealy writes the
            shopping lists, split by shop, with the quantities added up.
          </p>
        </div>
        <img
          className="week"
          src={mealyWeek}
          alt="A week in Mealy: three planned dinners beside the shopping list they add up to"
          width={956}
          height={670}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="facts">
        <a className="go" href="https://mealy.barrymichaeldoyle.com">
          Open Mealy
        </a>
        <span>Shared with your household</span>
      </div>
    </section>
  );
}

const PATCH_PULSE_DOCS = 'https://barrymichaeldoyle.github.io/patch-pulse/';

const patchPulseWays = [
  {
    name: 'CLI',
    about: 'Check a project from the terminal.',
    href: `${PATCH_PULSE_DOCS}cli/overview/`,
  },
  {
    name: 'VS Code',
    about: 'See updates next to your package.json. In development.',
    href: `${PATCH_PULSE_DOCS}vscode/overview/`,
  },
  {
    name: 'Slack',
    about: 'Get told when a package ships.',
    href: `${PATCH_PULSE_DOCS}slack-bot/`,
  },
  {
    name: 'Discord',
    about: 'Release alerts in your server.',
    href: `${PATCH_PULSE_DOCS}discord-bot/`,
  },
];

/**
 * Two heartbeats, a strong one and a weaker one. The spikes are narrow because
 * the line is stretched sideways to fill the section. It starts and ends on the
 * baseline so copies join up.
 */
const pulseTrace =
  'M0 120H262L274 98L288 152L310 -40L334 198L348 84L360 120H1244L1256 148L1272 34L1290 172L1302 120H1986';

export function PatchPulse() {
  return (
    <section className="panel pp" id="patch-pulse">
      <div className="hd">
        <img
          className="logo"
          src={patchPulseLogo}
          alt="Patch Pulse"
          width={720}
          height={120}
          loading="lazy"
        />
        <SourceLink href={sourceUrl('patchPulse')} />
      </div>
      <h2>Keep a pulse on your npm dependencies.</h2>
      <ul className="ways">
        {patchPulseWays.map(({ name, about, href }) => (
          <li key={name}>
            <a href={href}>
              <b>{name}</b>
              {about}
            </a>
          </li>
        ))}
      </ul>
      <div className="beat" aria-hidden="true">
        <svg viewBox="0 -60 3972 280" preserveAspectRatio="none">
          {/* The same trace twice, so sliding it half its width loops. */}
          {[0, 1986].map((x) => (
            <path
              key={x}
              transform={`translate(${x})`}
              d={pulseTrace}
              fill="none"
              stroke="#25ED9C"
              strokeWidth="3"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </div>
      <div className="facts">
        <a className="go" href={PATCH_PULSE_DOCS}>
          Read the docs
        </a>
      </div>
    </section>
  );
}

/**
 * Flint is not Barry's project, so it is not ranked with the others. It keeps a
 * fixed place after them however quiet his commits there have been.
 */
export function Flint() {
  return (
    <section className="panel flint" id="flint">
      <div className="hd">
        <div className="brand">Flint</div>
        <SourceLink href={`https://github.com/${FLINT_REPO}`} />
      </div>
      <div className="in">
        <div>
          <h2>
            On the committer team at <em>Flint</em>.
          </h2>
          <p>
            Flint is a fast, friendly linter for JavaScript, TypeScript and
            more. It isn&apos;t my project. I&apos;m one of the volunteers who
            triage issues and review pull requests.
          </p>
        </div>
        <img
          className="mark"
          src={flintLogo}
          alt="Flint"
          width={137}
          height={168}
          loading="lazy"
        />
      </div>
      <div className="facts">
        <a className="go" href="https://flint.fyi">
          Visit Flint
        </a>
        <a href="https://flint.fyi/project/team/">Team page</a>
      </div>
    </section>
  );
}
