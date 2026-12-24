import { Link } from '@tanstack/react-router';
import sudokuHeaderSmall from '~/assets/sudoku-header-1000.webp';
import sudokuHeader from '~/assets/sudoku-header.webp';
import { StoreBadges } from '~/components/StoreBadges';
import { links } from '~/constants';

const features = [
  'Works offline',
  'Daily puzzles, streaks, and stats',
  'Pencil notes, hints, and undo',
  'Light and dark mode',
  'No ads during puzzles',
];

export function SudokuScreen() {
  return (
    <div className="sd">
      <Link to="/" className="back">
        Barry Michael Doyle
      </Link>

      <h1>Offline Sudoku</h1>
      <p className="lead">
        Classic daily number puzzles. Free on the App Store and Google Play.
      </p>

      <div className="actions">
        <StoreBadges
          appStore={links.sudokuAppStore}
          playStore={links.sudokuPlayStore}
        />
        <a
          className="go quiet"
          href={links.sudokuSite}
          target="_blank"
          rel="noopener noreferrer"
        >
          Support &amp; privacy
        </a>
      </div>

      <div className="body">
        <p>
          Play 9x9 Sudoku on your iPhone or Android phone without needing an
          internet connection. Choose Easy, Medium, Hard, or Expert, and pick up
          where you left off.
        </p>
        <ul>
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <p className="by">
          By <Link to="/">Barry Michael Doyle</Link>. Source on{' '}
          <a href={links.sudokuRepo} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          .
        </p>
      </div>

      <div className="art">
        <img
          src={sudokuHeader}
          srcSet={`${sudokuHeaderSmall} 1000w, ${sudokuHeader} 2000w`}
          sizes="(max-width: 600px) 170vw, 100vw"
          alt="A black cat lying across an open Sudoku book, beside a coffee mug and a red pencil"
          width={2000}
          height={857}
        />
      </div>
    </div>
  );
}
