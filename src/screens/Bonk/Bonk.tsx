import { Link } from '@tanstack/react-router';
import bonkCards from '~/assets/bonk-cards.webp';
import bonkChess from '~/assets/bonk-chess.webp';
import bonkFight from '~/assets/bonk-fight.webp';
import bonkVideoPoster from '~/assets/bonk-video-poster.jpg';
import bonkVideo from '~/assets/bonk-video.mp4';

import { BonkEmail, BonkPage } from './BonkPage';

const rounds = [
  {
    image: bonkChess,
    alt: 'A chess board partly hidden by black eyes, with some pieces turned into question marks',
    title: 'Play chess',
    text: 'You get 45 seconds. Then the bell rings.',
  },
  {
    image: bonkCards,
    alt: 'Three cards to pick from: Knuckle Cruncher, Body Snatcher and Rope-a-Dope',
    title: 'Pick a card',
    text: 'It changes how your boxer fights.',
  },
  {
    image: bonkFight,
    alt: 'Two cartoon boxers trading punches in a ring with a chessboard floor',
    title: 'Get punched',
    text: 'What gets hurt in the ring makes your chess harder.',
  },
];

export function BonkScreen() {
  return (
    <BonkPage back={{ to: '/', label: 'Barry Michael Doyle' }}>
      <h1>
        Chess Boxing: <em>Rooks &amp; Hooks</em>
      </h1>
      <p className="intro">
        Chess, with a concussion. A silly game for iPhone and Android, and you
        don’t need to be good at chess. It isn’t out yet.
      </p>

      <video
        className="trailer"
        src={bonkVideo}
        poster={bonkVideoPoster}
        width={720}
        height={1280}
        controls
        playsInline
        preload="none"
        aria-label="Chess Boxing trailer, 22 seconds: a chess move, a bell, then a knockout"
      />

      <ol className="rounds">
        {rounds.map((round) => (
          <li key={round.title}>
            <img
              src={round.image}
              alt={round.alt}
              width={540}
              height={960}
              loading="lazy"
            />
            <h2>{round.title}</h2>
            <p>{round.text}</p>
          </li>
        ))}
      </ol>

      <p>
        Win by checkmate, by knockout, or by letting their clock run out. Coach
        Bonk will suggest moves. Some of them are good.
      </p>

      <h2>Questions</h2>
      <p>
        Try the <Link to="/bonk/help/">help page</Link>, or write to{' '}
        <BonkEmail />.
      </p>

      <nav className="foot" aria-label="Chess Boxing pages">
        <Link to="/bonk/help/">Help</Link>
        <Link to="/bonk/privacy/">Privacy policy</Link>
      </nav>
    </BonkPage>
  );
}
