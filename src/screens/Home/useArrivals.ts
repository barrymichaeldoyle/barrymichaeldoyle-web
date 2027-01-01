import { useEffect } from 'react';

/**
 * Plays the arrival of every `[data-act]` element the first time it scrolls
 * into view, and pauses its motion whenever it is out of view. The movement
 * itself is in app.css, under "Arrivals".
 *
 * The page is complete without this: only what is still below the line that
 * starts it is set back to its starting point, so nothing in plain view jumps
 * and nothing stays hidden if the script never loads.
 */
export function useArrivals() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // An arrival starts once its top is a fifth of the way up the screen, so the
    // beginning is not missed.
    const START = 0.8;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          target.toggleAttribute('data-paused', !isIntersecting);
        }
      },
      { rootMargin: `0px 0px ${Math.round((START - 1) * 100)}% 0px` }
    );

    const isBelow = (element: Element | null) =>
      !!element &&
      element.getBoundingClientRect().top >= window.innerHeight * START;

    for (const act of document.querySelectorAll('[data-act]')) {
      // The section is asked first: sections far down are not laid out yet, and
      // measuring inside one would force it.
      if (isBelow(act.closest('.panel')) || isBelow(act)) {
        act.setAttribute('data-armed', '');
        act.setAttribute('data-paused', '');
      }
      observer.observe(act);
    }
    return () => observer.disconnect();
  }, []);
}
