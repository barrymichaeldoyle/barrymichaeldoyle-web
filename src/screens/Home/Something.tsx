import { type CSSProperties, type MouseEvent, useEffect } from 'react';

import { something } from './letters';

/**
 * Glides to a project's section. Sections further down are not laid out until
 * the reader nears them, so a glide would aim at a position that moves on the
 * way. Laying them all out first gives it a target that stays put.
 */
function glide(event: MouseEvent<HTMLAnchorElement>, id: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const section = document.getElementById(id);
  if (!section) return;
  event.preventDefault();
  document.documentElement.classList.add('laid-out');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = still ? 'auto' : 'smooth';
  section.scrollIntoView({ behavior });
  // Moves keyboard focus with the reader, so the next Tab carries on from the
  // section and not from the hero.
  section.tabIndex = -1;
  section.focus({ preventScroll: true });
  // Images that load on the way can still nudge the section, so settle on it
  // once the glide stops.
  window.addEventListener(
    'scrollend',
    () => {
      const offset = Math.abs(section.getBoundingClientRect().top);
      // Correct small shifts without undoing Back or an interrupted glide.
      if (document.activeElement === section && offset > 1 && offset < 100) {
        section.scrollIntoView({ behavior });
      }
    },
    { once: true }
  );
  history.replaceState({ ...history.state, returnTile: id }, '');
  history.pushState(null, '', `#${id}`);
}

/** The word "something", one linked letter per project. */
export function Something() {
  // Back restores scroll position, but browsers can leave keyboard focus
  // thousands of pixels away in the project the visitor just left.
  useEffect(() => {
    function restoreTile(event: PopStateEvent) {
      const id = event.state?.returnTile;
      if (!id) return;
      document
        .querySelector<HTMLAnchorElement>(`.word a[href="#${CSS.escape(id)}"]`)
        ?.focus({ preventScroll: true });
    }
    window.addEventListener('popstate', restoreTile);
    return () => window.removeEventListener('popstate', restoreTile);
  }, []);

  return (
    <nav className="word" aria-label="Projects">
      {something.map(({ letter, id, name, ground, ink, glow, outline }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-label={name}
          title={name}
          style={
            {
              '--ground': ground,
              '--ink': ink,
              '--glow': `var(--${glow})`,
            } as CSSProperties
          }
          onClick={(event) => glide(event, id)}
        >
          <svg viewBox="0 0 80 100" aria-hidden="true">
            {outline ? (
              <path d={outline} fill="currentColor" />
            ) : (
              <text x="40" y="74" textAnchor="middle" fill="currentColor">
                {letter}
              </text>
            )}
          </svg>
        </a>
      ))}
    </nav>
  );
}
