import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';

import { HOWZIT_CONTACT_EMAIL } from './legal';

type Block = string | { list: string[] };

export type LegalSection = {
  heading: string;
  blocks: Block[];
};

type Props = {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
};

export function LegalPage({ title, updated, intro, sections }: Props) {
  return (
    <div className="mx-auto w-full max-w-2xl px-1 py-6">
      <nav className="mb-8">
        <Link to="/howzit/" className="flex items-center gap-2 text-foreground">
          <ArrowLeft className="h-4 w-4" />
          Howzit
        </Link>
      </nav>

      <header className="mb-10 space-y-3">
        <h1 className="text-3xl leading-tight font-bold tracking-tight text-cyan-400 md:text-4xl">
          {title}
        </h1>
        <p className="text-sm text-muted-foreground">Last updated {updated}</p>
        <p className="text-lg leading-relaxed text-foreground">{intro}</p>
      </header>

      <div className="space-y-10">
        {sections.map((section) => (
          <section key={section.heading} className="space-y-4">
            <h2 className="text-xl font-semibold text-foreground">
              {section.heading}
            </h2>
            {section.blocks.map((block) =>
              typeof block === 'string' ? (
                <p
                  key={block}
                  className="leading-relaxed text-muted-foreground"
                >
                  {block}
                </p>
              ) : (
                <ul key={block.list[0]} className="space-y-3">
                  {block.list.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )
            )}
          </section>
        ))}

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground">Contact</h2>
          <p className="leading-relaxed text-muted-foreground">
            Write to{' '}
            <a
              href={`mailto:${HOWZIT_CONTACT_EMAIL}`}
              className="text-cyan-400 hover:underline"
            >
              {HOWZIT_CONTACT_EMAIL}
            </a>{' '}
            about anything on this page.
          </p>
        </section>
      </div>
    </div>
  );
}
