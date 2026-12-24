import { Link } from '@tanstack/react-router';

import { HOWZIT_CONTACT_EMAIL } from './legal';
import { BackToHowzit } from './LegalPage';

const features = [
  'Log meals, workouts and weigh-ins by typing or talking',
  'A daily dashboard of energy and protein against your targets',
  'Advice, reviews and training plans from an AI coach',
  'Reminders that follow what you have logged',
];

export function HowzitScreen() {
  return (
    <div className="hz">
      <BackToHowzit to="/" label="Barry Michael Doyle" />

      <div className="doc">
        <h1>
          Howzit: <em>Health Coach</em>
        </h1>
        <p className="intro">
          Tell the coach what you ate and how you trained. It keeps the log and
          helps you plan the next day.
        </p>

        <h2>What it does</h2>
        <ul>
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <p>
          Howzit gives general guidance on food and training. It is not a
          doctor.
        </p>

        <h2>Support</h2>
        <p>
          Something not working, or a question about your subscription? Write to{' '}
          <a href={`mailto:${HOWZIT_CONTACT_EMAIL}`}>{HOWZIT_CONTACT_EMAIL}</a>.
          To cancel Plus, open Subscriptions in the store you bought it from,
          either your App Store settings or Google Play.
        </p>

        <h2 id="delete-account">Delete your Howzit account</h2>
        <p>
          In the app, open Profile and choose Delete account. It happens
          straight away.
        </p>
        <p>
          Without the app, write to{' '}
          <a
            href={`mailto:${HOWZIT_CONTACT_EMAIL}?subject=Delete%20my%20Howzit%20account`}
          >
            {HOWZIT_CONTACT_EMAIL}
          </a>{' '}
          from the email address you sign in with and ask us to delete your
          account. We delete it within 30 days and write back when it is done.
        </p>
        <p>
          Either way we delete your profile, your log, your conversation with
          the coach, your photos, the coach’s notes and your sign-in. Our
          providers’ server logs expire on their own schedules, usually within
          30 days. Apple, Google and RevenueCat keep purchase records as the law
          and their own policies require. Deleting your account does not cancel
          Plus, so cancel it in the store first.
        </p>

        <nav className="foot" aria-label="Howzit policies">
          <Link to="/howzit/privacy/">Privacy policy</Link>
          <Link to="/howzit/terms/">Terms of use</Link>
        </nav>
      </div>
    </div>
  );
}
