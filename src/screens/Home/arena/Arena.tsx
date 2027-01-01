import { type CSSProperties, useEffect, useRef, useState } from 'react';
import pawn from '~/assets/chess-boxing/b1.webp?no-inline';
import darkKnight from '~/assets/chess-boxing/b2.webp?no-inline';
import queen from '~/assets/chess-boxing/b5.webp?no-inline';
import banana from '~/assets/chess-boxing/banana.webp?no-inline';
import duck from '~/assets/chess-boxing/duck.webp?no-inline';
import nigel from '~/assets/chess-boxing/fan-0.webp';
import granny from '~/assets/chess-boxing/fan-5.webp';
import neighs from '~/assets/chess-boxing/fan-6.webp';
import checkula from '~/assets/chess-boxing/fan-7.webp';
import rob from '~/assets/chess-boxing/fan-8.webp';
import coach from '~/assets/chess-boxing/fan-9.webp';
import still from '~/assets/chess-boxing/fight.webp';
import fish from '~/assets/chess-boxing/fish.webp?no-inline';
import kingFaces from '~/assets/chess-boxing/king.webp';
import myFaces from '~/assets/chess-boxing/me.webp';
import ring from '~/assets/chess-boxing/ring.webp';
import frontRow from '~/assets/chess-boxing/row-0.webp';
import backRow from '~/assets/chess-boxing/row-1.webp';
import toilet from '~/assets/chess-boxing/toilet.webp?no-inline';
import knight from '~/assets/chess-boxing/w2.webp?no-inline';
import bishop from '~/assets/chess-boxing/w3.webp?no-inline';
import rook from '~/assets/chess-boxing/w4.webp?no-inline';

import { type Fight } from './fight';

/** The other opponents, cheering. `left` is a share of the ring's width. */
const fans = [
  { src: granny, left: -4.1 },
  { src: coach, left: 6.83 },
  { src: neighs, left: 18.06 },
  { src: rob, left: 65.31 },
  { src: checkula, left: 76.1 },
  { src: nigel, left: 86.75 },
];

/** What has been thrown in the air: place, width and turn. */
const loose = [
  { src: knight, left: 68, top: 4.9, width: 7, turn: 29 },
  { src: queen, left: 80.3, top: -0.2, width: 7.3, turn: 40 },
  { src: rook, left: 91.8, top: 6.6, width: 6.7, turn: -23 },
  { src: darkKnight, left: 32.9, top: 9.7, width: 7, turn: -29 },
  { src: bishop, left: 21.3, top: 0.2, width: 7, turn: 29 },
  { src: pawn, left: 8.7, top: 5.9, width: 6.1, turn: 40 },
  { src: duck, left: 73.5, top: 5.3, width: 9.3, turn: 17 },
  { src: banana, left: 85.4, top: -5.3, width: 9.3, turn: -34 },
  { src: toilet, left: 13.6, top: 6.6, width: 9.3, turn: 23 },
  { src: fish, left: 25.9, top: 4.9, width: 9.3, turn: -29 },
];

function loadImage(src: string) {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

/** Shakes the ring and everything loose in it as a punch lands. */
function shake(scene: HTMLElement, hard: boolean) {
  const ease = 'cubic-bezier(0.2, 1, 0.3, 1)';
  const s = hard ? 9 : 3.5;
  scene.animate(
    [
      { transform: 'none' },
      { transform: `translate(${-s}px, ${s / 2}px)` },
      { transform: `translate(${s * 0.7}px, ${-s / 3}px)` },
      { transform: 'none' },
    ],
    { duration: hard ? 420 : 240, easing: ease }
  );
  for (const item of scene.querySelectorAll('.loose')) {
    const x = Math.random() * 30 - 15;
    const turn = (Math.random() - 0.5) * (hard ? 200 : 50);
    item.animate(
      [
        { translate: '0 0', rotate: '0deg' },
        {
          translate: `${x}% ${hard ? -45 : -14}%`,
          rotate: `${turn}deg`,
          offset: 0.3,
        },
        { translate: '0 0', rotate: '0deg' },
      ],
      { duration: hard ? 1300 : 700, easing: 'ease-out' }
    );
  }
  if (!hard) return;
  scene.querySelectorAll('.fan, .row').forEach((one, i) => {
    one.animate(
      [
        { translate: '0 0' },
        { translate: '0 -9%' },
        { translate: '0 0' },
        { translate: '0 -6%' },
        { translate: '0 0' },
      ],
      { duration: 900 + i * 60, easing: 'ease-in-out' }
    );
  });
}

/**
 * The ring from the top of chessbox.ing. On the server, with reduced motion and
 * until the fight has loaded it is a still picture of a punch. After that the
 * two boxers fight, and a visitor can join in.
 */
export function Arena() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fightRef = useRef<Fight | null>(null);
  const [live, setLive] = useState(false);
  const [moving, setMoving] = useState(false);
  const [near, setNear] = useState(false);
  const [seen, setSeen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [words, setWords] = useState('Bet you can’t hit me.');
  /** The king's answer to the visitor's last punch, for screen readers. */
  const [heard, setHeard] = useState('');

  // The setting can change while the page is open.
  useEffect(() => {
    const allowed = matchMedia('(prefers-reduced-motion: no-preference)');
    const update = () => setMoving(allowed.matches);
    update();
    allowed.addEventListener('change', update);
    return () => allowed.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;
    const nearby = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        nearby.disconnect();
      },
      { rootMargin: '50%' }
    );
    const inView = new IntersectionObserver(([entry]) =>
      setSeen(entry.isIntersecting)
    );
    nearby.observe(scene);
    inView.observe(scene);
    return () => {
      nearby.disconnect();
      inView.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!near || !moving) return;
    let gone = false;
    Promise.all([
      import('./fight'),
      loadImage(myFaces),
      loadImage(kingFaces),
    ]).then(
      ([{ startFight }, me, king]) => {
        const scene = sceneRef.current;
        const canvas = canvasRef.current;
        if (gone || !scene || !canvas) return;
        fightRef.current = startFight({
          canvas,
          faces: [me, king],
          say: (said, theirs) => {
            setWords(said);
            if (theirs) setHeard(`The king: ${said}`);
          },
          thump: (hard) => shake(scene, hard),
        });
        setLive(fightRef.current !== null);
      },
      () => {
        // The still picture is still there.
      }
    );
    return () => {
      gone = true;
      fightRef.current?.stop();
      fightRef.current = null;
      setLive(false);
    };
  }, [near, moving]);

  const running = live && seen && !paused;
  useEffect(() => {
    fightRef.current?.run(running);
  }, [running]);

  return (
    <div className={live ? 'arena live' : 'arena'}>
      <div className={running ? 'scene' : 'scene held'} ref={sceneRef}>
        <img className="ring" src={ring} alt="" width={2560} height={1097} />
        {fans.map(({ src, left }, i) => (
          <img
            className="fan"
            key={src}
            src={src}
            alt=""
            width={480}
            height={672}
            style={
              { left: `${left}%`, '--wait': `${i * -0.23}s` } as CSSProperties
            }
          />
        ))}
        {loose.map(({ src, left, top, width, turn }, i) => (
          <img
            className="loose"
            key={src}
            src={src}
            alt=""
            width={200}
            height={200}
            style={
              {
                left: `${left}%`,
                top: `${top}%`,
                width: `${width}%`,
                '--turn': `${turn}deg`,
                '--wait': `${i * -1.7}s`,
                '--time': `${6 + (i % 4)}s`,
              } as CSSProperties
            }
          />
        ))}
        <img
          className="fight"
          src={still}
          alt="A cartoon boxer in a Viking helmet punches a king on a chessboard floor while the other opponents cheer"
          width={1400}
          height={1040}
        />
        <canvas className="fight" ref={canvasRef} aria-hidden="true" />
        <img className="row" src={frontRow} alt="" width={1920} height={240} />
        <img className="row" src={backRow} alt="" width={1920} height={240} />
        {live && (
          <>
            <button
              className="punch"
              type="button"
              aria-label="Punch the king"
              disabled={paused}
              onClick={() => fightRef.current?.punch()}
            />
            {words && (
              <p className="bubble" aria-hidden="true">
                {words}
              </p>
            )}
          </>
        )}
      </div>
      {live && (
        <p className="heard" role="status">
          {heard}
        </p>
      )}
      {live && (
        <button
          className="pause"
          type="button"
          onClick={() => setPaused(!paused)}
        >
          {paused ? 'Play' : 'Pause'}
        </button>
      )}
    </div>
  );
}
