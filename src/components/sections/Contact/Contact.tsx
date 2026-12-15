import { Link } from '@tanstack/react-router';
import { Mail } from 'lucide-react';
import { type ReactNode } from 'react';
import { LinkedIn } from '~/components/icons/LinkedIn';
import { X } from '~/components/icons/X';
import { Button } from '~/components/ui/button';
import { links, sections } from '~/constants';

interface ContactSectionProps {
  hideLink?: boolean;
}

export function ContactSection({ hideLink }: ContactSectionProps) {
  function LinkWrapper({ children }: { children: ReactNode }) {
    if (hideLink) {
      return children;
    }

    return (
      <Link to={`#${sections.contact}` as string} data-slot="button">
        {children}
      </Link>
    );
  }

  return (
    <section id={sections.contact} className="py-32 text-center">
      <div className="mx-auto flex max-w-lg flex-col gap-2">
        <LinkWrapper>
          <h2 className="mb-4 text-3xl font-bold text-cyan-400">
            Let&apos;s Connect
          </h2>
        </LinkWrapper>

        <p>
          Want to chat about dev tools, F1, or a weekend project idea? Reach out
          on{' '}
          <a href={links.twitter} target="_blank" rel="noopener noreferrer">
            X
          </a>{' '}
          or by email.
        </p>
        <br />
        <p className="text-sm text-muted-foreground">
          I&apos;m happily employed full time and not looking for roles, but
          I&apos;m always up for a good conversation.
        </p>
        <div className="flex flex-row items-center justify-center gap-4 pt-4 sm:flex-row">
          <Button variant="neon" size="lg" className="w-fit" asChild>
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedIn />
              LinkedIn
            </a>
          </Button>
          <Button variant="neon" size="lg" className="w-fit" asChild>
            <a href={links.twitter} target="_blank" rel="noopener noreferrer">
              <X />X
            </a>
          </Button>
          <Button variant="neon" size="lg" className="w-fit" asChild>
            <a href={links.email}>
              <Mail />
              Email Me
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
