import { Link } from '@tanstack/react-router';
import { Code2, MapPin } from 'lucide-react';
import { LazyParticles } from '~/components/lazy/LazyParticles';
import { StackOverflowFlair } from '~/components/StackOverflowFlair/StackOverflowFlair';
import { CURRENT_YEAR, links, TITLES, YEARS_EXPERIENCE } from '~/constants';

import { SocialButtons } from '../socials/SocialButtons';

export function Footer() {
  return (
    <footer className="relative bg-background-secondary print:hidden">
      <div className="relative z-10 w-full px-4 pt-12 pb-4 sm:px-8">
        {/* Main Footer Content */}
        <div className="mb-8 grid grid-cols-1 items-start gap-8 md:grid-cols-4">
          {/* Professional Info */}
          <div className="text-center md:text-left">
            <p className="mb-3 text-lg font-semibold text-foreground">
              Barry Michael Doyle
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center justify-center gap-2 md:justify-start">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span>Cape Town, South Africa</span>
              </div>
              <p>{YEARS_EXPERIENCE}+ Years Professional Experience</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="text-center md:text-left">
            <h2 className="mb-3 text-sm font-semibold text-foreground">
              Navigation
            </h2>
            <div className="space-y-2 text-sm">
              <Link to="/" className="link block">
                Home
              </Link>
              <Link to="/work-with-me/" className="link block">
                Work With Me
              </Link>
              <Link to="/blog/" className="link block">
                Blog
              </Link>
              <Link to="/cv/" className="link block">
                CV
              </Link>
            </div>
          </div>

          {/* Social Links & StackOverflow Flair */}
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center space-x-3">
              <SocialButtons />
            </div>
            <StackOverflowFlair />
          </div>

          {/* Professional Titles */}
          <div className="text-center md:text-right">
            <h2 className="mb-3 text-sm font-semibold text-foreground">
              Professional Roles
            </h2>
            <div className="space-y-1 text-sm text-muted-foreground">
              {TITLES.map((title) => (
                <em
                  key={title}
                  className="block whitespace-nowrap text-muted-foreground"
                >
                  {title}
                </em>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright & Open Source */}
        <div className="border-t border-primary/25 pt-6">
          <div className="flex flex-col items-center space-y-3">
            {/* Open Source Link */}
            <div className="text-center">
              <a
                href={links.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-row items-center gap-2 text-xs"
              >
                <Code2 className="h-3 w-3" />
                <span>Open Source on GitHub</span>
              </a>
            </div>

            {/* Copyright */}
            <div className="text-center text-sm text-muted-foreground">
              <p>
                &copy; {CURRENT_YEAR} Barry Michael Doyle. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
      <LazyParticles
        particleSpread={15}
        particleColors={['#46b5ff', '#ffffff']}
        particleCount={100}
        sizeRandomness={10}
        particleBaseSize={50}
        speed={1}
        alphaParticles
      />
    </footer>
  );
}
