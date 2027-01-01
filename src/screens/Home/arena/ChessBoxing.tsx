import { type MouseEvent, useRef } from 'react';
import logo from '~/assets/chess-boxing/logo.webp';
import trailerPoster from '~/assets/chess-boxing/trailer-poster.jpg';

import { Arena } from './Arena';

/** Barry's pick for the top of the page, above the ranked projects. */
export function ChessBoxing() {
  const trailer = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // Without the script the link goes to the same trailer on the game's site.
  function openTrailer(event: MouseEvent) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    trailer.current?.showModal();
    // A browser that refuses still shows the video's own play button.
    video.current?.play().catch(() => {});
  }

  return (
    <section className="panel cb" id="chess-boxing">
      <span className="src closed">Closed source</span>
      <div className="bill" data-act="">
        <h2>
          <img
            src={logo}
            alt="Chess Boxing: Rooks &amp; Hooks"
            width={640}
            height={470}
          />
        </h2>
        <p className="pitch">
          <span>Play chess.</span> <span>Get punched.</span>{' '}
          <span>Keep playing chess.</span>
        </p>
        <div className="facts">
          <a className="go" href="https://chessbox.ing/">
            See the game
          </a>
          <a href="https://chessbox.ing/#trailer" onClick={openTrailer}>
            Watch the trailer
          </a>
        </div>
        <p className="soon">Coming soon to iPhone, iPad and Android.</p>
      </div>
      <Arena />
      <dialog
        ref={trailer}
        aria-label="Chess Boxing trailer"
        onClose={() => video.current?.pause()}
        onClick={(event) => {
          // A click on the dialog itself is a click outside the video.
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <video
          ref={video}
          src="/videos/chess-boxing.mp4"
          poster={trailerPoster}
          width={720}
          height={1280}
          controls
          playsInline
          preload="none"
          aria-label="22 seconds: a chess move, a bell, then a knockout"
        />
        <form method="dialog">
          <button type="submit">Close</button>
        </form>
      </dialog>
    </section>
  );
}
