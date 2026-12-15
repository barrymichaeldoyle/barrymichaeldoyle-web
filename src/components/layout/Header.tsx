import { Link, useLocation } from '@tanstack/react-router';
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { sections } from '~/constants';
import { cn } from '~/lib/utils';

import { DevElement } from '../DevElement/DevElement';

export function Header() {
  const { pathname, hash } = useLocation();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // The image usually finishes loading before hydration attaches onLoad, so
    // without this the placeholder pulses forever and the logo never appears.
    const image = imageRef.current;
    if (!image?.complete) {
      return;
    }

    if (image.naturalWidth > 0) {
      setImageLoaded(true);
    } else {
      setImageError(true);
    }
  }, []);

  const hideLogo = pathname === '/';
  const showLogo = !hideLogo;
  const isAbout = hash === sections.about;
  const isProjects = hash === sections.projects;
  const isContact = hash === sections.contact;
  const isHome = pathname === '/' && !isAbout && !isProjects && !isContact;

  const hideHashSections = showLogo;

  return (
    <header
      className={cn(
        'fixed top-0 right-0 left-0 z-50 flex p-2 print:hidden',
        hideLogo && 'justify-end'
      )}
    >
      <div
        className={cn(
          'flex w-full items-center justify-between gap-1 rounded-full border border-cyan-400/30 bg-background/50 px-1 py-1 shadow-[0_0_12px_rgba(34,211,238,0.15)] backdrop-blur-sm transition-all duration-500',
          hideLogo && 'w-fit',
          'mx-auto sm:mx-0'
        )}
      >
        {!hideLogo && (
          <Link to="/" className="flex h-9 flex-row gap-1.5">
            <div className="relative">
              {/* Loading placeholder */}
              {!imageLoaded && !imageError && (
                <div className="h-9 w-9 animate-pulse rounded-full border-2 border-cyan-400 bg-background-secondary shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
              )}

              {/* Fallback image */}
              {imageError && (
                <img
                  src="/favicon.svg"
                  alt="Barry Michael Doyle"
                  className="h-9 w-9 rounded-full border-2 border-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]"
                />
              )}

              {/* Main profile image */}
              <picture>
                <source srcSet="/profile.webp" type="image/webp" />
                <img
                  ref={imageRef}
                  src="/profile.png"
                  alt="Barry Michael Doyle"
                  fetchPriority="high"
                  width={36}
                  height={36}
                  decoding="async"
                  className={cn(
                    'h-9 w-9 rounded-full border-2 border-cyan-400 object-cover shadow-[0_0_8px_rgba(34,211,238,0.6)]',
                    !imageLoaded && !imageError && 'hidden'
                  )}
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                />
              </picture>
            </div>
            <div className="relative flex flex-col gap-1">
              <span className="relative -top-1 text-sm font-bold whitespace-nowrap text-cyan-400">
                Barry Michael Doyle
              </span>
              <DevElement className="absolute top-4.5 left-2.5 w-30 text-white" />
            </div>
          </Link>
        )}
        <nav className="flex gap-1">
          <NavLink active={isHome} to="/">
            Home
          </NavLink>
          <NavLink
            active={isAbout}
            to={pathname === '/' ? `#${sections.about}` : `/#${sections.about}`}
            hideOnSm={hideHashSections}
            hideOnXs
          >
            About
          </NavLink>
          <NavLink
            active={isProjects}
            to={
              pathname === '/'
                ? `#${sections.projects}`
                : `/#${sections.projects}`
            }
            hideOnSm={hideHashSections}
            hideOnXs
          >
            Projects
          </NavLink>
          <NavLink
            active={isContact}
            to={
              pathname === '/'
                ? `#${sections.contact}`
                : `/#${sections.contact}`
            }
            hideOnSm={hideHashSections}
            hideOnXs
          >
            Contact
          </NavLink>
          <NavLink
            active={pathname.startsWith('/work-with-me')}
            to="/work-with-me/"
            hideOnXs
          >
            Work With Me
          </NavLink>
          <NavLink active={pathname.includes('/blog')} to="/blog/">
            Blog
          </NavLink>
          <NavLink active={pathname.startsWith('/cv')} to="/cv/">
            CV
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

function NavLink({
  active,
  to,
  children,
  hideOnSm,
  hideOnXs,
}: {
  active?: boolean;
  to: string;
  children: ReactNode;
  hideOnSm?: boolean;
  hideOnXs?: boolean;
}) {
  return (
    <Link
      to={to}
      className={cn(
        'rounded-full p-2 px-3 text-sm font-medium transition-colors duration-500',
        active
          ? 'border border-cyan-400/80 bg-cyan-400/20 text-cyan-400'
          : 'text-foreground hover:bg-cyan-400/10',
        hideOnSm ? 'hidden sm:block' : hideOnXs && 'hidden xs:block'
      )}
      data-slot="button"
    >
      {children}
    </Link>
  );
}
