const INK = '#0d0c08';

/**
 * The Grand Prix Picks helmet, drawn as the game draws it. `chin` marks a
 * team's second driver.
 */
export function PodiumHelmet({
  fill,
  chin = false,
}: {
  fill: string;
  chin?: boolean;
}) {
  return (
    <svg viewBox="0 0 100 92" aria-hidden="true">
      <path
        d="M8 54C6 22 26 4 50 4s44 18 42 50l-3 20q-2 13-16 13H27q-14 0-16-13Z"
        fill={fill}
        stroke={INK}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      {chin && (
        <path d="M10 62h80l-2 13q-2 11-15 11H27q-13 0-15-11Z" fill="#fff6dc" />
      )}
      <path
        d="M17 36Q20 17 35 12"
        fill="none"
        stroke="#fff"
        strokeOpacity={0.5}
        strokeWidth={5}
        strokeLinecap="round"
      />
      <rect
        x={13}
        y={35}
        width={74}
        height={33}
        rx={15}
        fill="#1d1b14"
        stroke={INK}
        strokeWidth={5}
      />
      <g className="eyes">
        <circle cx={37} cy={51} r={11} fill="#fff" />
        <circle cx={63} cy={51} r={11} fill="#fff" />
        <circle cx={40} cy={52} r={5.5} fill={INK} />
        <circle cx={66} cy={52} r={5.5} fill={INK} />
      </g>
    </svg>
  );
}
