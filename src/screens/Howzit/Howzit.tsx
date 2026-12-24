import { Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';

import { HOWZIT_CONTACT_EMAIL } from './legal';

const features = [
  'Log meals, workouts and weigh-ins by typing or talking',
  'A daily dashboard of energy and protein against your targets',
  'Advice, reviews and training plans from an AI coach',
  'Reminders that follow what you have logged',
];

export function HowzitScreen() {
  return (
    <div className="mx-auto w-full max-w-2xl px-1 py-6">
      <nav className="mb-8">
        <Link to="/" className="flex items-center gap-2 text-foreground">
          <ArrowLeft className="h-4 w-4" />
          Back home
        </Link>
      </nav>

      <header className="mb-8 space-y-3">
        <p className="text-sm font-semibold tracking-wide text-cyan-400/80 uppercase">
          iOS app
        </p>
        <h1 className="text-3xl leading-tight font-bold tracking-tight text-cyan-400 md:text-4xl">
          Howzit: Health Coach
        </h1>
        <p className="text-lg leading-relaxed text-foreground md:text-xl">
          Tell the coach what you ate and how you trained. It keeps the log and
          helps you plan the next day.
        </p>
      </header>

      <div className="mb-10 space-y-4 text-muted-foreground">
        <ul className="space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        <p>
          Howzit gives general guidance on food and training. It is not a
          doctor.
        </p>
      </div>

      <section className="mb-10 space-y-3">
        <h2 className="text-xl font-semibold text-foreground">Support</h2>
        <p className="leading-relaxed text-muted-foreground">
          Something not working, or a question about your subscription? Write to{' '}
          <a
            href={`mailto:${HOWZIT_CONTACT_EMAIL}`}
            className="text-cyan-400 hover:underline"
          >
            {HOWZIT_CONTACT_EMAIL}
          </a>
          . To cancel Plus, open Subscriptions in the store you bought it from,
          either your App Store settings or Google Play.
        </p>
      </section>

      <section id="delete-account" className="mb-10 space-y-3">
        <h2 className="text-xl font-semibold text-foreground">
          Delete your Howzit account
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          In the app, open Profile and choose Delete account. It happens
          straight away.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Without the app, write to{' '}
          <a
            href={`mailto:${HOWZIT_CONTACT_EMAIL}?subject=Delete%20my%20Howzit%20account`}
            className="text-cyan-400 hover:underline"
          >
            {HOWZIT_CONTACT_EMAIL}
          </a>{' '}
          from the email address you sign in with and ask us to delete your
          account. We delete it within 30 days and write back when it is done.
        </p>
        <p className="leading-relaxed text-muted-foreground">
          Either way we delete your profile, your log, your conversation with
          the coach, your photos, the coach’s notes and your sign-in. Our
          providers’ server logs expire on their own schedules, usually within
          30 days. Apple, Google and RevenueCat keep purchase records as the law
          and their own policies require. Deleting your account does not cancel
          Plus, so cancel it in the store first.
        </p>
      </section>

      <p className="flex gap-6 text-sm">
        <Link to="/howzit/privacy/" className="text-cyan-400 hover:underline">
          Privacy policy
        </Link>
        <Link to="/howzit/terms/" className="text-cyan-400 hover:underline">
          Terms of use
        </Link>
      </p>
    </div>
  );
}
