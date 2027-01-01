/**
 * The Flint logo, the same drawing as `flint-logo.svg`. Inline so the flame,
 * the heart and the sparks can move while the logs stay put.
 */
export function FlintMark() {
  const logs =
    'M14 153.306L35.8 136.306L57.6 153.306L79.4 136.306L101.2 153.306L123 136.306';
  return (
    <div className="mark" data-act="">
      <svg viewBox="0 0 137 168" fill="none" role="img" aria-label="Flint">
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d={logs} stroke="#000" strokeWidth="28" />
          <path d={logs} stroke="#886035" strokeWidth="12" />
        </g>
        <g className="sparks" fill="#f58a3a">
          <circle cx="34" cy="62" r="2.4" />
          <circle cx="104" cy="44" r="2" />
          <circle cx="58" cy="22" r="1.8" />
          <circle cx="116" cy="66" r="2.2" />
        </g>
        <g className="flame" stroke="#352100" strokeWidth="8">
          <path
            d="M89.2451 38.27C89.2451 11.4737 67.7109 5.3064 67.7109 5.3064C67.7109 5.3064 67.7109 27.1235 51.7757 38.27C29.4869 53.8606 16.1492 66.0869 18.1824 90.0698C20.4519 116.842 42.4059 136.531 69.4337 136.304C96.2134 136.08 117.877 116.619 119.824 90.0698C121.77 63.5204 104.75 50.6848 104.75 50.6848C104.75 50.6848 96.3181 66.0209 89.2451 63.9559C80.5309 61.4116 89.2451 52.3972 89.2451 38.27Z"
            fill="#F2BF80"
          />
          <path
            className="heart"
            d="M98.9767 93.5385C98.5187 121.096 69.6647 132.306 69.6647 132.306C69.6647 132.306 38.9784 120.162 38.9788 93.5385C38.9789 86.0652 43.4645 81.5661 49.9707 80.4602C58.2147 79.059 69.6647 87.6924 69.6647 87.6924C69.6647 87.6924 80.6567 79.5261 88.4427 80.4602C94.8794 81.2325 99.0854 87.0003 98.9767 93.5385Z"
            fill="#AB1B1B"
          />
        </g>
      </svg>
    </div>
  );
}
