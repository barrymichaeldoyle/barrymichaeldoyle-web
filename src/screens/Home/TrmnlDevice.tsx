import { type ReactNode } from 'react';
import trmnlLogo from '~/assets/trmnl-logo.svg';

/**
 * A white TRMNL seen from the front, in the proportions of TRMNL's own line
 * drawings. The OG takes an 800 by 480 screen and has the logo pressed into its
 * chin; the larger X takes a 4:3 screen and has none. It fills its parent.
 */
export function TrmnlDevice({
  model,
  children,
}: {
  model: 'og' | 'x';
  children: ReactNode;
}) {
  return (
    <div className={`device ${model}`}>
      <div className="screen">{children}</div>
      {model === 'og' && (
        <img className="pressed" src={trmnlLogo} alt="" loading="lazy" />
      )}
    </div>
  );
}
