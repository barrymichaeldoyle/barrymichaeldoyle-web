import { type Enquiry } from './schema';

export const FROM_ADDRESS = 'Barry Michael Doyle <barry@barrymichaeldoyle.com>';
export const NOTIFICATION_ADDRESS = 'barry@barrymichaeldoyle.com';

/**
 * Everything in an enquiry is attacker-controlled and gets echoed back into an
 * HTML email, so it all goes through here first.
 */
export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * The shared thread root. Both emails reference it, so the submitter's reply and
 * Barry's notification land in the same conversation.
 */
export function threadMessageId(enquiryId: string): string {
  return `<intake-${enquiryId}@barrymichaeldoyle.com>`;
}

export function enquirySubject(): string {
  return 'Your project enquiry';
}

interface DetailRow {
  label: string;
  value: string;
}

function detailRows(enquiry: Enquiry): DetailRow[] {
  const rows: DetailRow[] = [];

  if (enquiry.company) {
    rows.push({ label: 'Company or context', value: enquiry.company });
  }
  if (enquiry.launchDate) {
    rows.push({ label: 'Ideal launch date', value: enquiry.launchDate });
  }
  if (enquiry.budget) {
    rows.push({ label: 'Budget range', value: enquiry.budget });
  }

  rows.push({ label: 'The brief', value: enquiry.details });

  if (enquiry.assets) {
    rows.push({ label: 'Existing assets', value: enquiry.assets });
  }

  rows.push({
    label: 'Open to a referral',
    value: enquiry.openToReferral ? 'Yes' : 'No',
  });

  return rows;
}

function rowsAsText(rows: DetailRow[]): string {
  return rows.map((row) => `${row.label}:\n${row.value}`).join('\n\n');
}

function rowsAsHtml(rows: DetailRow[]): string {
  return rows
    .map(
      (row) =>
        `<tr>` +
        `<td style="padding:8px 16px 8px 0;vertical-align:top;color:#555;white-space:nowrap;">${escapeHtml(row.label)}</td>` +
        `<td style="padding:8px 0;vertical-align:top;white-space:pre-wrap;">${escapeHtml(row.value)}</td>` +
        `</tr>`
    )
    .join('');
}

function wrapHtml(body: string): string {
  return (
    `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;` +
    `font-size:15px;line-height:1.6;color:#1a1a1a;max-width:600px;">${body}</div>`
  );
}

export interface EmailContent {
  subject: string;
  html: string;
  text: string;
}

/** Sent to the person who filled in the form. This is the root of the thread. */
export function buildAcknowledgementEmail(enquiry: Enquiry): EmailContent {
  const rows = detailRows(enquiry);
  const referralLine = enquiry.openToReferral
    ? ' And since you said you are open to it, I will introduce you to someone in my network who can pick it up.'
    : '';

  const text = [
    `Hi ${enquiry.name},`,
    '',
    "Thanks for sending this through. I've got it.",
    '',
    'I read every submission myself, and I will get back to you within a few days. Weekends are for building, so I am not always quick, but I do always reply.',
    '',
    `If it's a fit, we'll agree a scope, a price and an end date before any building starts. If it isn't, whether that's wrong timing or just bigger than a weekend, I'll tell you quickly rather than leave you hanging.${referralLine}`,
    '',
    "Here's what you sent me, so you've got a copy:",
    '',
    rowsAsText(rows),
    '',
    'If you left anything out, just hit reply and add it here. The more detail I have, the faster we get to a yes or no.',
    '',
    'Barry',
    '',
    '--',
    'Barry Michael Doyle, barrymichaeldoyle.com',
    'I build products for fun. Weekends only, fixed scope.',
  ].join('\n');

  const html = wrapHtml(
    `<p>Hi ${escapeHtml(enquiry.name)},</p>` +
      `<p>Thanks for sending this through. I&rsquo;ve got it.</p>` +
      `<p>I read every submission myself, and I&rsquo;ll get back to you within a few days. Weekends are for building, so I&rsquo;m not always quick, but I do always reply.</p>` +
      `<p>If it&rsquo;s a fit, we&rsquo;ll agree a scope, a price and an end date before any building starts. If it isn&rsquo;t, whether that&rsquo;s wrong timing or just bigger than a weekend, I&rsquo;ll tell you quickly rather than leave you hanging.${escapeHtml(referralLine)}</p>` +
      `<p>Here&rsquo;s what you sent me, so you&rsquo;ve got a copy:</p>` +
      `<table style="border-collapse:collapse;width:100%;font-size:14px;">${rowsAsHtml(rows)}</table>` +
      `<p>If you left anything out, just hit reply and add it here. The more detail I have, the faster we get to a yes or no.</p>` +
      `<p>Barry</p>` +
      `<hr style="border:none;border-top:1px solid #e5e5e5;margin:24px 0 12px;" />` +
      `<p style="font-size:13px;color:#666;margin:0;">Barry Michael Doyle &middot; ` +
      `<a href="https://barrymichaeldoyle.com" style="color:#0b7285;">barrymichaeldoyle.com</a><br />` +
      `I build products for fun. Weekends only, fixed scope.</p>`
  );

  return { subject: enquirySubject(), html, text };
}

/** Sent to Barry, threaded onto the acknowledgement above. */
export function buildNotificationEmail(enquiry: Enquiry): EmailContent {
  const rows = detailRows(enquiry);

  const text = [
    `${enquiry.name} <${enquiry.email}> sent a project enquiry.`,
    '',
    rowsAsText(rows),
    '',
    enquiry.referralSource
      ? `How they found you: ${enquiry.referralSource}`
      : 'How they found you: not given',
    '',
    'Reply to this email to answer them directly, in the same thread as their acknowledgement.',
  ].join('\n');

  const html = wrapHtml(
    `<p><strong>${escapeHtml(enquiry.name)}</strong> ` +
      `&lt;<a href="mailto:${encodeURIComponent(enquiry.email)}" style="color:#0b7285;">${escapeHtml(enquiry.email)}</a>&gt; ` +
      `sent a project enquiry.</p>` +
      `<table style="border-collapse:collapse;width:100%;font-size:14px;">${rowsAsHtml(rows)}</table>` +
      `<p style="font-size:13px;color:#666;">How they found you: ` +
      `${enquiry.referralSource ? escapeHtml(enquiry.referralSource) : 'not given'}</p>` +
      `<p style="font-size:13px;color:#666;">Reply to this email to answer them directly, in the same thread as their acknowledgement.</p>`
  );

  return { subject: enquirySubject(), html, text };
}

/** Shows the sender's name in your inbox instead of a generic forms address. */
export function notificationFromName(enquiry: Enquiry): string {
  // Quoted display names cannot contain quotes or newlines.
  const safeName = enquiry.name.replaceAll(/["\r\n]/g, '').slice(0, 60);
  return `"${safeName} via barrymichaeldoyle.com" <barry@barrymichaeldoyle.com>`;
}
