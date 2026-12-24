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
          either your App Store settings or Google Play. To delete your account
          and everything in it, open Profile in the app and choose Delete
          account.
        </p>

        <nav className="foot" aria-label="Howzit policies">
          <Link to="/howzit/privacy/">Privacy policy</Link>
          <Link to="/howzit/terms/">Terms of use</Link>
        </nav>
      </div>
    </div>
  );
}
