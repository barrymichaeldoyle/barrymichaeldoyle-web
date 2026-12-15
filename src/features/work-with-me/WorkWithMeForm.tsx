import { useServerFn } from '@tanstack/react-start';
import { Loader2, Send } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '~/components/ui/button';
import { links } from '~/constants';

import {
  BUDGET_RANGES,
  DETAILS_MIN_LENGTH,
  type EnquiryFieldErrors,
  enquirySchema,
  FIELD_LIMITS,
  toFieldErrors,
} from './schema';
import { submitEnquiry } from './submit';

/**
 * Cloudflare's always-passes test key, so the form works locally with no setup.
 * The real key comes from VITE_PUBLIC_TURNSTILE_SITE_KEY.
 */
const TURNSTILE_TEST_SITE_KEY = '1x00000000000000000000AA';
const TURNSTILE_SCRIPT =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

declare global {
  interface Window {
    turnstile?: {
      render: (
        element: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          'error-callback'?: () => void;
          'expired-callback'?: () => void;
          theme?: 'light' | 'dark' | 'auto';
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

function useTurnstile() {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | undefined>(undefined);
  const [token, setToken] = useState('');

  useEffect(() => {
    const siteKey =
      import.meta.env.VITE_PUBLIC_TURNSTILE_SITE_KEY ?? TURNSTILE_TEST_SITE_KEY;

    function render() {
      const container = containerRef.current;
      if (!container || !window.turnstile || widgetIdRef.current) {
        return;
      }

      widgetIdRef.current = window.turnstile.render(container, {
        sitekey: siteKey,
        theme: 'dark',
        callback: setToken,
        'error-callback': () => setToken(''),
        'expired-callback': () => setToken(''),
      });
    }

    if (window.turnstile) {
      render();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${TURNSTILE_SCRIPT}"]`
    );
    const script = existing ?? document.createElement('script');
    script.addEventListener('load', render);

    if (!existing) {
      script.src = TURNSTILE_SCRIPT;
      script.async = true;
      document.head.appendChild(script);
    }

    return () => {
      script.removeEventListener('load', render);
      if (widgetIdRef.current) {
        // The success state unmounts this container; without an explicit remove
        // the Turnstile script logs a warning about the orphaned widget.
        window.turnstile?.remove(widgetIdRef.current);
        widgetIdRef.current = undefined;
      }
    };
  }, []);

  function reset() {
    setToken('');
    window.turnstile?.reset(widgetIdRef.current);
  }

  return { containerRef, token, reset };
}

const fieldClass =
  'w-full rounded-md border-2 border-cyan-400/40 bg-background-secondary/40 px-3 py-2 text-base ' +
  'text-foreground placeholder:text-muted-foreground/60 focus:border-cyan-400 focus:outline-none';

export function WorkWithMeForm() {
  const submit = useServerFn(submitEnquiry);
  const formId = useId();
  const { containerRef, token, reset: resetTurnstile } = useTurnstile();

  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [formError, setFormError] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const errorEntries = Object.entries(errors);

  useEffect(() => {
    if (errorEntries.length > 0) {
      errorSummaryRef.current?.focus();
    }
  }, [errorEntries.length]);

  useEffect(() => {
    if (status === 'sent') {
      successRef.current?.focus();
    }
  }, [status]);

  function fieldId(name: string) {
    return `${formId}-${name}`;
  }

  function describedBy(name: string, hasHelp: boolean) {
    const ids = [];
    if (hasHelp) ids.push(`${fieldId(name)}-help`);
    if (errors[name as keyof EnquiryFieldErrors]) {
      ids.push(`${fieldId(name)}-error`);
    }
    return ids.length > 0 ? ids.join(' ') : undefined;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError('');

    const formData = new FormData(event.currentTarget);
    const candidate = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      company: String(formData.get('company') ?? ''),
      details: String(formData.get('details') ?? ''),
      launchDate: String(formData.get('launchDate') ?? ''),
      budget: String(formData.get('budget') ?? ''),
      assets: String(formData.get('assets') ?? ''),
      openToReferral: formData.get('openToReferral') === 'on',
      referralSource: String(formData.get('referralSource') ?? ''),
      website: String(formData.get('website') ?? ''),
      turnstileToken: token,
    };

    const parsed = enquirySchema.safeParse(candidate);
    if (!parsed.success) {
      setErrors(toFieldErrors(parsed.error));
      return;
    }

    setErrors({});
    setStatus('sending');

    try {
      const result = await submit({ data: parsed.data });
      if (result.ok) {
        setStatus('sent');
        return;
      }
      setStatus('idle');
      setFormError(result.message ?? 'Something went wrong. Please try again.');
      resetTurnstile();
    } catch {
      setStatus('idle');
      setFormError(
        `Something went wrong sending that. Please email me directly instead.`
      );
      resetTurnstile();
    }
  }

  if (status === 'sent') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="rounded-lg border-2 border-cyan-400/60 bg-background-secondary/50 p-6 text-center outline-none"
      >
        <h3 className="mb-2 text-cyan-400">Got it, thank you!</h3>
        <p className="text-muted-foreground">
          I&apos;ve sent you a copy of what you submitted. I reply within a few
          days. Weekends are for building. If you think of anything else, just
          reply to that email.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      {errorEntries.length > 0 && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className="rounded-md border-2 border-red-400/60 bg-red-950/30 p-4 outline-none"
        >
          <p className="mb-2 font-semibold text-red-300">
            Please fix the following before sending:
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-red-200">
            {errorEntries.map(([field, message]) => (
              <li key={field}>
                <a
                  href={`#${fieldId(field)}`}
                  className="text-red-200 underline"
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Field
        id={fieldId('name')}
        label="Your name"
        required
        error={errors.name}
      >
        <input
          id={fieldId('name')}
          name="name"
          type="text"
          required
          maxLength={FIELD_LIMITS.name}
          autoComplete="name"
          aria-describedby={describedBy('name', false)}
          aria-invalid={errors.name ? true : undefined}
          className={fieldClass}
        />
      </Field>

      <Field
        id={fieldId('email')}
        label="Email"
        required
        error={errors.email}
        help="So I can reply, and so you get a copy of what you sent."
      >
        <input
          id={fieldId('email')}
          name="email"
          type="email"
          required
          maxLength={FIELD_LIMITS.email}
          autoComplete="email"
          aria-describedby={describedBy('email', true)}
          aria-invalid={errors.email ? true : undefined}
          className={fieldClass}
        />
      </Field>

      <Field
        id={fieldId('company')}
        label="Company or context"
        error={errors.company}
        help="Optional. A business, a wedding, a side project - whatever this is for."
      >
        <input
          id={fieldId('company')}
          name="company"
          type="text"
          maxLength={FIELD_LIMITS.company}
          aria-describedby={describedBy('company', true)}
          className={fieldClass}
        />
      </Field>

      <Field
        id={fieldId('details')}
        label="Tell me everything"
        required
        error={errors.details}
        help={`Goals, audience, must-have features, examples you like. The more detail now, the faster we get to a yes or no, and a quote. Vague briefs mean more back and forth before any building happens. At least ${DETAILS_MIN_LENGTH} characters.`}
      >
        <textarea
          id={fieldId('details')}
          name="details"
          required
          rows={8}
          maxLength={FIELD_LIMITS.details}
          aria-describedby={describedBy('details', true)}
          aria-invalid={errors.details ? true : undefined}
          className={fieldClass}
        />
      </Field>

      <Field
        id={fieldId('launchDate')}
        label="Ideal launch date"
        error={errors.launchDate}
        help="Optional. Is there a hard deadline, like a wedding or a conference?"
      >
        <input
          id={fieldId('launchDate')}
          name="launchDate"
          type="date"
          aria-describedby={describedBy('launchDate', true)}
          className={fieldClass}
        />
      </Field>

      <Field
        id={fieldId('budget')}
        label="Budget range"
        error={errors.budget}
        help="Optional, and not a commitment. It just helps me tell you quickly whether this is realistic."
      >
        <select
          id={fieldId('budget')}
          name="budget"
          defaultValue=""
          aria-describedby={describedBy('budget', true)}
          className={fieldClass}
        >
          <option value="">Prefer not to say</option>
          {BUDGET_RANGES.map((range) => (
            <option key={range} value={range}>
              {range}
            </option>
          ))}
        </select>
      </Field>

      <Field
        id={fieldId('assets')}
        label="Existing assets"
        error={errors.assets}
        help="Optional. Domain? Branding? Content ready to go? Links to things you like?"
      >
        <textarea
          id={fieldId('assets')}
          name="assets"
          rows={3}
          maxLength={FIELD_LIMITS.assets}
          aria-describedby={describedBy('assets', true)}
          className={fieldClass}
        />
      </Field>

      <div className="flex items-start gap-3">
        <input
          id={fieldId('openToReferral')}
          name="openToReferral"
          type="checkbox"
          defaultChecked
          className="mt-1 h-4 w-4 shrink-0 accent-cyan-400"
        />
        <label htmlFor={fieldId('openToReferral')} className="text-sm">
          If Barry can&apos;t take this on, I&apos;m happy to be introduced to
          someone in his network.
        </label>
      </div>

      <Field
        id={fieldId('referralSource')}
        label="How did you find me?"
        error={errors.referralSource}
        help="Optional, but I'm always curious."
      >
        <input
          id={fieldId('referralSource')}
          name="referralSource"
          type="text"
          maxLength={FIELD_LIMITS.referralSource}
          aria-describedby={describedBy('referralSource', true)}
          className={fieldClass}
        />
      </Field>

      {/* Honeypot. Hidden from people, irresistible to bots. */}
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 overflow-hidden"
      >
        <label htmlFor={fieldId('website')}>Website</label>
        <input
          id={fieldId('website')}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div ref={containerRef} className="min-h-[65px]" />

      {formError && (
        <p role="alert" className="text-sm text-red-300">
          {formError}{' '}
          <a href={links.email} className="underline">
            barry@barrymichaeldoyle.com
          </a>
        </p>
      )}

      <Button
        type="submit"
        variant="neon"
        size="lg"
        disabled={status === 'sending'}
        className="w-fit"
      >
        {status === 'sending' ? (
          <>
            <Loader2 className="animate-spin" />
            Sending
          </>
        ) : (
          <>
            <Send />
            Send it over
          </>
        )}
      </Button>
    </form>
  );
}

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  help?: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ id, label, required, help, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="font-semibold">
        {label}
        {required && (
          <span className="ml-1 text-cyan-400" aria-hidden="true">
            *
          </span>
        )}
        {required && <span className="sr-only"> (required)</span>}
      </label>
      {help && (
        <p id={`${id}-help`} className="text-sm text-muted-foreground">
          {help}
        </p>
      )}
      {children}
      {error && (
        <p id={`${id}-error`} className="text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
