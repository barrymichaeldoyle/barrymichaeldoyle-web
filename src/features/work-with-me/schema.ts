import { z } from 'zod';

export const BUDGET_RANGES = [
  'Not sure yet',
  'Under R10,000',
  'R10,000 - R25,000',
  'R25,000 - R50,000',
  'R50,000+',
] as const;

/**
 * Caps exist so a submission can never grow into a payload worth relaying. Every
 * one of these values gets echoed back in an email, so they are deliberately
 * tight.
 */
export const FIELD_LIMITS = {
  name: 100,
  email: 254,
  company: 150,
  details: 4000,
  assets: 2000,
  referralSource: 200,
} as const;

export const DETAILS_MIN_LENGTH = 200;

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'Please tell me your name.')
    .max(
      FIELD_LIMITS.name,
      `Please keep this under ${FIELD_LIMITS.name} characters.`
    ),
  email: z
    .string()
    .trim()
    .min(1, 'Please add an email address so I can reply.')
    .max(FIELD_LIMITS.email)
    .pipe(z.email('That email address does not look right.')),
  company: z
    .string()
    .trim()
    .max(FIELD_LIMITS.company)
    .optional()
    .or(z.literal('')),
  details: z
    .string()
    .trim()
    .min(
      DETAILS_MIN_LENGTH,
      `Please give me at least ${DETAILS_MIN_LENGTH} characters. The more detail now, the faster we get to a yes or no.`
    )
    .max(FIELD_LIMITS.details, 'That is longer than I can take in one go.'),
  launchDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Please use the date picker.')
    .optional()
    .or(z.literal('')),
  budget: z.enum(BUDGET_RANGES).optional().or(z.literal('')),
  assets: z
    .string()
    .trim()
    .max(FIELD_LIMITS.assets)
    .optional()
    .or(z.literal('')),
  openToReferral: z.boolean(),
  referralSource: z
    .string()
    .trim()
    .max(FIELD_LIMITS.referralSource)
    .optional()
    .or(z.literal('')),
  /**
   * Honeypot. Real people never see this field, so anything in it is a bot.
   * Deliberately permissive: the handler silently drops filled submissions
   * rather than returning an error that tells a bot what gave it away.
   */
  website: z.string().max(200),
  turnstileToken: z.string(),
});

export type Enquiry = z.infer<typeof enquirySchema>;

export type EnquiryFieldErrors = Partial<Record<keyof Enquiry, string>>;

/** Flattens a Zod error into one message per field, in form order. */
export function toFieldErrors(error: z.ZodError<Enquiry>): EnquiryFieldErrors {
  const errors: EnquiryFieldErrors = {};

  for (const issue of error.issues) {
    const field = issue.path[0] as keyof Enquiry | undefined;
    if (field && !errors[field]) {
      errors[field] = issue.message;
    }
  }

  return errors;
}
