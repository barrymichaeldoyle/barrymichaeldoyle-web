import { Link } from '@tanstack/react-router';
import howzitIcon from '~/assets/howzit-icon.webp';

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

/** The link at the top of every Howzit page, back up one level. */
export function BackToHowzit({
  to,
  label,
}: {
  to: '/' | '/howzit/';
  label: string;
}) {
  return (
    <Link to={to} className="back">
      <img src={howzitIcon} alt="" width={256} height={256} />
      {label}
    </Link>
  );
}

export function LegalPage({ title, updated, intro, sections }: Props) {
  return (
    <div className="hz">
      <BackToHowzit to="/howzit/" label="Howzit" />

      <div className="doc">
        <h1>{title}</h1>
        <p className="updated">Last updated {updated}</p>
        <p className="intro">{intro}</p>

        {sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.blocks.map((block) =>
              typeof block === 'string' ? (
                <p key={block}>{block}</p>
              ) : (
                <ul key={block.list[0]}>
                  {block.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )
            )}
          </section>
        ))}

        <section>
          <h2>Contact</h2>
          <p>
            Write to{' '}
            <a href={`mailto:${HOWZIT_CONTACT_EMAIL}`}>
              {HOWZIT_CONTACT_EMAIL}
            </a>{' '}
            about anything on this page.
          </p>
        </section>
      </div>
    </div>
  );
}
