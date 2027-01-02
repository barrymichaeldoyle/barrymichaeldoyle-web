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

  // The dialog leaves the page the moment it closes, so it drops away first.
  async function closeTrailer() {
    const dialog = trailer.current;
    if (!dialog?.open || 'closing' in dialog.dataset) return;
    dialog.dataset.closing = '';
    video.current?.pause();
    await Promise.allSettled(
      dialog.getAnimations({ subtree: true }).map((each) => each.finished)
    );
    dialog.close();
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
        onCancel={(event) => {
          event.preventDefault();
          void closeTrailer();
        }}
        onClose={(event) => {
          delete event.currentTarget.dataset.closing;
          video.current?.pause();
        }}
        onClick={(event) => {
          // A click on the dialog itself is a click outside the video.
          if (event.target === event.currentTarget) void closeTrailer();
        }}
      >
        <video
          ref={video}
          src="/videos/chess-boxing-trailer.mp4"
          poster={trailerPoster}
          width={720}
          height={1280}
          controls
          loop
          playsInline
          preload="none"
          aria-label="27 seconds: mate in one, a bell, a concussion, then a knockout"
        />
        <button type="button" onClick={() => void closeTrailer()}>
          Close
        </button>
      </dialog>
    </section>
  );
}
