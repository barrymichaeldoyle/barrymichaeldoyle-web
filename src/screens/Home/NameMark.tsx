import { useEffect, useRef } from 'react';

/**
 * The name fixed in the top corner. Each section below has its own colours, so
 * it takes the text colour of whichever section is under it, and hides over the
 * hero, where the name is already the headline.
 */
export function NameMark() {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const mark = ref.current;
    if (!mark) return;

    const tint = () => {
      const line = mark.getBoundingClientRect().bottom;
      const under = [...document.querySelectorAll<HTMLElement>('.panel')].find(
        (panel) => {
          const { top, bottom } = panel.getBoundingClientRect();
          return top <= line && bottom > line;
        }
      );
      if (!under) return;
      mark.style.setProperty('--me', getComputedStyle(under).color);
      mark.classList.toggle('off', under.id === 'top');
    };

    tint();
    window.addEventListener('scroll', tint, { passive: true });
    window.addEventListener('resize', tint);
    return () => {
      window.removeEventListener('scroll', tint);
      window.removeEventListener('resize', tint);
    };
  }, []);

  return (
    <a ref={ref} className="me off" href="#top">
      Barry Michael Doyle
    </a>
  );
}
