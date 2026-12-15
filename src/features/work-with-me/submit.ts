import { createServerFn } from '@tanstack/react-start';
import { getRequest } from '@tanstack/react-start/server';

import {
  buildAcknowledgementEmail,
  buildNotificationEmail,
  enquirySubject,
  FROM_ADDRESS,
  NOTIFICATION_ADDRESS,
  notificationFromName,
  threadMessageId,
} from './emails';
import { type Enquiry, enquirySchema } from './schema';

export interface SubmitResult {
  ok: boolean;
  /** Shown to the user verbatim, so it never leaks internals. */
  message?: string;
}

interface ServerEnv {
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
}

/**
 * Imported lazily so `cloudflare:workers` never reaches a client bundle.
 */
async function getServerEnv(): Promise<ServerEnv> {
  try {
    const { env } = await import('cloudflare:workers');
    return env as unknown as ServerEnv;
  } catch {
    // Not running on workerd (tests, or a node dev server).
    return (globalThis as { process?: { env?: ServerEnv } }).process?.env ?? {};
  }
}

/**
 * Cloudflare's always-passes test secret. Used locally so the form is usable
 * without any keys; production fails closed instead (see verifyTurnstile).
 */
const TURNSTILE_TEST_SECRET = '1x0000000000000000000000000000000AA';

const RATE_LIMIT = { max: 3, windowMs: 60 * 60 * 1000 } as const;

/**
 * Best-effort, per-isolate rate limiting. It resets whenever Cloudflare spins up
 * a fresh isolate, so it is a speed bump rather than a guarantee - see
 * human-todos.md for the durable version.
 */
const recentSubmissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (recentSubmissions.get(ip) ?? []).filter(
    (at) => now - at < RATE_LIMIT.windowMs
  );

  if (hits.length >= RATE_LIMIT.max) {
    recentSubmissions.set(ip, hits);
    return true;
  }

  hits.push(now);
  recentSubmissions.set(ip, hits);

  // Keep the map from growing without bound on a long-lived isolate.
  if (recentSubmissions.size > 500) {
    for (const [key, times] of recentSubmissions) {
      if (times.every((at) => now - at >= RATE_LIMIT.windowMs)) {
        recentSubmissions.delete(key);
      }
    }
  }

  return false;
}

async function verifyTurnstile(
  token: string,
  ip: string,
  env: ServerEnv,
  isProduction: boolean
): Promise<boolean> {
  const secret = env.TURNSTILE_SECRET_KEY;

  if (!secret) {
    if (isProduction) {
      // Fail closed: a missing secret in production must not silently disable
      // the only bot check on a form that sends email.
      console.error('TURNSTILE_SECRET_KEY is not set; rejecting submission.');
      return false;
    }
    return verifyTurnstile(
      token,
      ip,
      { TURNSTILE_SECRET_KEY: TURNSTILE_TEST_SECRET },
      false
    );
  }

  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  body.append('remoteip', ip);

  const response = await fetch(
    'https://challenges.cloudflare.com/turnstile/v0/siteverify',
    { method: 'POST', body }
  );

  if (!response.ok) {
    console.error('Turnstile siteverify failed', response.status);
    return false;
  }

  const result = (await response.json()) as { success?: boolean };
  return result.success === true;
}

interface ResendPayload {
  from: string;
  to: string[];
  subject: string;
  html: string;
  text: string;
  reply_to?: string;
  headers?: Record<string, string>;
}

async function sendEmail(
  payload: ResendPayload,
  apiKey: string
): Promise<boolean> {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    console.error('Resend send failed', response.status, await response.text());
    return false;
  }

  return true;
}

export const submitEnquiry = createServerFn({ method: 'POST' })
  .validator((data: unknown) => enquirySchema.parse(data))
  .handler(async ({ data }): Promise<SubmitResult> => {
    const enquiry = data as Enquiry;
    const request = getRequest();
    const isProduction = new URL(request.url).protocol === 'https:';
    const ip =
      request.headers.get('cf-connecting-ip') ??
      request.headers.get('x-forwarded-for') ??
      'unknown';

    // The honeypot is validated by the schema too, but never trust one layer.
    if (enquiry.website) {
      return { ok: true };
    }

    if (isRateLimited(ip)) {
      return {
        ok: false,
        message:
          "That's a few submissions in a row. Please give it an hour, or email me directly at barry@barrymichaeldoyle.com.",
      };
    }

    const env = await getServerEnv();

    const verified = await verifyTurnstile(
      enquiry.turnstileToken,
      ip,
      env,
      isProduction
    );
    if (!verified) {
      return {
        ok: false,
        message:
          "The bot check didn't pass. Please reload the page and try again, or email me directly at barry@barrymichaeldoyle.com.",
      };
    }

    const acknowledgement = buildAcknowledgementEmail(enquiry);
    const notification = buildNotificationEmail(enquiry);
    const messageId = threadMessageId(crypto.randomUUID());

    if (!env.RESEND_API_KEY) {
      if (isProduction) {
        console.error('RESEND_API_KEY is not set; cannot deliver enquiry.');
        return {
          ok: false,
          message:
            'Something went wrong on my side. Please email me directly at barry@barrymichaeldoyle.com.',
        };
      }

      // Local dry run so the whole flow is testable without any keys.
      console.info('[work-with-me] RESEND_API_KEY unset, logging instead.');
      console.info('--- To submitter ---\n', acknowledgement.text);
      console.info('--- To Barry ---\n', notification.text);
      return { ok: true };
    }

    const acknowledgementSent = await sendEmail(
      {
        from: FROM_ADDRESS,
        to: [enquiry.email],
        subject: acknowledgement.subject,
        html: acknowledgement.html,
        text: acknowledgement.text,
        // No reply_to: replies should reach Barry, not bounce back to the sender.
        headers: { 'Message-ID': messageId },
      },
      env.RESEND_API_KEY
    );

    const notificationSent = await sendEmail(
      {
        from: notificationFromName(enquiry),
        to: [NOTIFICATION_ADDRESS],
        subject: enquirySubject(),
        html: notification.html,
        text: notification.text,
        reply_to: enquiry.email,
        // Threads this onto the acknowledgement in Barry's mailbox.
        headers: { 'In-Reply-To': messageId, References: messageId },
      },
      env.RESEND_API_KEY
    );

    if (!notificationSent) {
      return {
        ok: false,
        message:
          'Something went wrong sending this to me. Please email me directly at barry@barrymichaeldoyle.com.',
      };
    }

    if (!acknowledgementSent) {
      // Barry has the brief, so the submission is not lost. Say so honestly.
      console.error('Acknowledgement email failed for', enquiry.email);
    }

    return { ok: true };
  });
