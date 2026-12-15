import { describe, expect, it } from 'vitest';

import {
  buildAcknowledgementEmail,
  buildNotificationEmail,
  escapeHtml,
  notificationFromName,
  threadMessageId,
} from '../emails';
import { type Enquiry, enquirySchema, toFieldErrors } from '../schema';

const validEnquiry: Enquiry = {
  name: 'Jane Smith',
  email: 'jane@example.com',
  company: 'Smith & Co',
  details: 'x'.repeat(220),
  launchDate: '2026-11-01',
  budget: 'R10,000 - R25,000',
  assets: 'We have a domain already.',
  openToReferral: true,
  referralSource: 'YouTube',
  website: '',
  turnstileToken: 'token',
};

describe('enquirySchema', () => {
  it('accepts a complete enquiry', () => {
    expect(enquirySchema.safeParse(validEnquiry).success).toBe(true);
  });

  it('accepts an enquiry with only the required fields', () => {
    const result = enquirySchema.safeParse({
      name: 'Jane',
      email: 'jane@example.com',
      company: '',
      details: 'y'.repeat(200),
      launchDate: '',
      budget: '',
      assets: '',
      openToReferral: false,
      referralSource: '',
      website: '',
      turnstileToken: 't',
    });
    expect(result.success).toBe(true);
  });

  it('rejects a brief that is too short', () => {
    const result = enquirySchema.safeParse({ ...validEnquiry, details: 'Hi' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(toFieldErrors(result.error).details).toMatch(/at least 200/);
    }
  });

  it('rejects a bad email address', () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      email: 'not-an-email',
    });
    expect(result.success).toBe(false);
  });

  it('accepts a filled honeypot so the handler can drop it silently', () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      website: 'http://spam.example',
    });
    expect(result.success).toBe(true);
  });

  it('rejects oversized input', () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      details: 'x'.repeat(5000),
    });
    expect(result.success).toBe(false);
  });

  it('reports one message per field', () => {
    const result = enquirySchema.safeParse({
      ...validEnquiry,
      name: '',
      email: 'nope',
    });
    if (!result.success) {
      const errors = toFieldErrors(result.error);
      expect(Object.keys(errors)).toEqual(['name', 'email']);
    }
  });
});

describe('escapeHtml', () => {
  it('neutralises markup', () => {
    expect(escapeHtml('<script>alert("x")</script>')).toBe(
      '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;'
    );
  });
});

describe('emails', () => {
  it('echoes the submitted details back to the sender', () => {
    const email = buildAcknowledgementEmail(validEnquiry);
    expect(email.text).toContain('Jane Smith');
    expect(email.text).toContain(validEnquiry.details);
    expect(email.text).toContain('Smith & Co');
  });

  it('mentions the referral only when they opted in', () => {
    expect(buildAcknowledgementEmail(validEnquiry).text).toContain(
      'introduce you to someone'
    );
    expect(
      buildAcknowledgementEmail({ ...validEnquiry, openToReferral: false }).text
    ).not.toContain('introduce you to someone');
  });

  it('escapes injected markup in the HTML part', () => {
    const email = buildAcknowledgementEmail({
      ...validEnquiry,
      name: '<img src=x onerror=alert(1)>',
    });
    expect(email.html).not.toContain('<img src=x');
    expect(email.html).toContain('&lt;img src=x');
  });

  it('gives both emails the same subject so they thread', () => {
    expect(buildAcknowledgementEmail(validEnquiry).subject).toBe(
      buildNotificationEmail(validEnquiry).subject
    );
  });

  it('builds a routable message id', () => {
    expect(threadMessageId('abc-123')).toBe(
      '<intake-abc-123@barrymichaeldoyle.com>'
    );
  });

  it('strips quotes and newlines from the notification display name', () => {
    const from = notificationFromName({
      ...validEnquiry,
      name: 'Ev"il\r\nBcc: victim@example.com',
    });
    expect(from).not.toContain('\r');
    expect(from).not.toContain('\n');
    expect(from.match(/"/g)).toHaveLength(2);
  });
});
