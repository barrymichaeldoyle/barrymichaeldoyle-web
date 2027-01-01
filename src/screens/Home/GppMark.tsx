const INK = '#0d0c08';

/**
 * The Grand Prix Picks logo. Inline rather than an image so its eyes can blink.
 * It has a bigger visor than the podium helmets, to read at this size.
 */
export function GppMark() {
  return (
    <svg viewBox="0 0 100 92" aria-hidden="true">
      <path
        d="M8 54C6 22 26 4 50 4s44 18 42 50l-3 20q-2 13-16 13H27q-14 0-16-13Z"
        fill="#d4ff3f"
        stroke={INK}
        strokeWidth={7}
        strokeLinejoin="round"
      />
      <rect x={11} y={31} width={78} height={40} rx={18} fill={INK} />
      <g className="eyes">
        <circle cx={34} cy={51} r={15} fill="#fff" />
        <circle cx={66} cy={51} r={15} fill="#fff" />
        <circle cx={38} cy={52} r={7.5} fill={INK} />
        <circle cx={70} cy={52} r={7.5} fill={INK} />
      </g>
    </svg>
  );
}
