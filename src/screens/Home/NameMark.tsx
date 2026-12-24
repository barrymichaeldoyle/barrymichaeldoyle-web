import { useEffect, useRef } from 'react';
import barry from '~/assets/barry.webp';

import { SocialIcon, socials } from './socials';

/**
 * The tab hanging from the top edge: portrait, name and social links. Each
 * section below has its own colours, so the tab takes the text, background and
 * accent colours of whichever section is under it. It hides over the hero, which
 * already shows all three at full size.
 */
export function NameMark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mark = ref.current;
    if (!mark) return;

    const place = () => {
      // The tab's lower edge when shown. Its own rectangle would be wrong
      // while it is slid away or sliding in.
      const line = mark.offsetHeight;
      const under = [...document.querySelectorAll<HTMLElement>('.panel')].find(
        (panel) => {
          const { top, bottom } = panel.getBoundingClientRect();
          return top <= line && bottom > line;
        }
      );
      if (!under) return;
      const style = getComputedStyle(under);
      const { color, backgroundColor, backgroundImage } = style;
      // A section painted with a gradient has no flat colour, so take the
      // gradient's first stop.
      const flat = /^rgba\(.*, 0\)$/.test(backgroundColor)
        ? backgroundImage.match(/rgba?\([^)]+\)/)?.[0]
        : backgroundColor;
      mark.style.setProperty('--me', color);
      if (flat) mark.style.setProperty('--me-bg', flat);
      // Each section names its accent, which the tab wears as its border.
      mark.style.setProperty(
        '--me-edge',
        style.getPropertyValue('--accent').trim() || color
      );
      const hidden = under.id === 'top';
      mark.classList.toggle('off', hidden);
      mark.inert = hidden;
    };

    place();
    window.addEventListener('scroll', place, { passive: true });
    window.addEventListener('resize', place);
    // Late images and fonts can move the sections without any scrolling.
    const moved = new ResizeObserver(place);
    moved.observe(document.body);
    return () => {
      window.removeEventListener('scroll', place);
      window.removeEventListener('resize', place);
      moved.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="me off">
      <a className="home" href="#top">
        <span className="pic">
          <img src={barry} alt="" width={800} height={800} />
        </span>
        <span className="nm">Barry Michael Doyle</span>
      </a>
      <nav aria-label="Barry elsewhere">
        {socials.map(({ name, href, path }) => (
          <a key={name} href={href} aria-label={name}>
            <SocialIcon path={path} />
          </a>
        ))}
      </nav>
    </div>
  );
}
