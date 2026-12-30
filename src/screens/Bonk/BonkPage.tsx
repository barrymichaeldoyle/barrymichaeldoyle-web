import { Link } from '@tanstack/react-router';
import bonkIcon from '~/assets/bonk-icon.webp';

import type { ReactNode } from 'react';

export const BONK_CONTACT_EMAIL = 'barry@barrymichaeldoyle.com';
export const BONK_PRIVACY_UPDATED = '30 December 2026';

export function BonkEmail() {
  return <a href={`mailto:${BONK_CONTACT_EMAIL}`}>{BONK_CONTACT_EMAIL}</a>;
}

type Props = {
  back: { to: '/' | '/bonk/'; label: string };
  children: ReactNode;
};

/** The frame around every Chess Boxing page: a link back up, then the page. */
export function BonkPage({ back, children }: Props) {
  return (
    <div className="bk">
      <Link to={back.to} className="back">
        <img src={bonkIcon} alt="" width={256} height={256} />
        {back.label}
      </Link>
      <div className="doc">{children}</div>
    </div>
  );
}
