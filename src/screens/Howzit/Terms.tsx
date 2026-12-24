import {
  APPLE_EULA_URL,
  HOWZIT_CONTACT_EMAIL,
  HOWZIT_OPERATOR,
  HOWZIT_TERMS_UPDATED,
} from './legal';
import { LegalPage, type LegalSection } from './LegalPage';

const SECTIONS: LegalSection[] = [
  {
    heading: 'Who we are',
    blocks: [
      `Howzit: Health Coach is operated by ${HOWZIT_OPERATOR}, a company registered in South Africa. By using Howzit you agree to these terms. If you do not agree, do not use it.`,
      `If you got the app from the App Store, Apple’s standard Licensed Application End User License Agreement also applies to it. You can read it at ${APPLE_EULA_URL}. Where the two differ on how the service works, these terms apply.`,
    ],
  },
  {
    heading: 'Your account',
    blocks: [
      'You need an account to use Howzit, and you must be 18 or older. Keep your sign-in details to yourself. You are responsible for what happens under your account. Give accurate details about yourself, because the coach’s targets depend on them.',
    ],
  },
  {
    heading: 'Howzit is not medical advice',
    blocks: [
      'Howzit gives general guidance on food and training. It is not a doctor, a dietitian or a physiotherapist, and nothing it says is a diagnosis or a treatment.',
      'Talk to a health professional before you change how you eat or train if you have a medical condition, take medication, are pregnant or breastfeeding, or have a history of disordered eating. In an emergency, call your local emergency number.',
      'The coach is an AI. Its estimates of energy, protein and energy burned are estimates, and it can be wrong. Check anything that matters, such as an allergen, against the packaging or with a professional.',
    ],
  },
  {
    heading: 'Plans and payment',
    blocks: [
      {
        list: [
          'Free plan. Logging by text and voice, your dashboard and your progress are free, up to 20 messages a day. You get 3 coach replies a week for advice, meal plans, reviews and reading a photo of a meal. Questions about your health never count towards that limit.',
          'Trial. New accounts get Plus for 14 days at no charge. No payment details are needed, and nothing is charged when it ends.',
          'Plus. A subscription with no weekly limit on coach replies, training plans towards your events, search through your chat and up to 100 messages a day. Fair use is up to 40 coach replies a day, on Plus and on the trial. Logging does not count towards those 40, and questions about your health are answered even after you reach them. It is billed monthly or yearly.',
        ],
      },
      'The store you buy Plus from takes the payment: Apple through your App Store account, or Google through your Google Play account. The price is shown in the app before you buy. A subscription renews at the end of each period until you cancel, and the store may charge you up to 24 hours before the period ends. Cancel at least 24 hours before then to stop the next charge. You keep Plus until the period you paid for ends.',
      'Cancel in the store you bought from: your App Store settings, or Subscriptions in Google Play. Removing the app from your phone does not cancel a subscription.',
      'Apple and Google each handle refunds under their own policies. We may change prices or what each plan includes. A price change for an existing subscription follows the rules of the store you bought from.',
    ],
  },
  {
    heading: 'Your content',
    blocks: [
      'What you put into Howzit stays yours. You give us permission to store it and process it, including by sending it to our AI provider, for the sole purpose of running the service for you. Our privacy policy describes this.',
    ],
  },
  {
    heading: 'Using the service properly',
    blocks: [
      {
        list: [
          'Do not use Howzit for anyone’s care but your own.',
          'Do not try to break it, overload it, or get at another person’s data.',
          'Do not use automated tools to send messages.',
          'Do not send content that is unlawful or that you have no right to share.',
        ],
      },
      'We may suspend an account that breaks these rules.',
    ],
  },
  {
    heading: 'Garmin',
    blocks: [
      'If you connect Garmin Connect, your use of it stays under Garmin’s own terms. Howzit is not made, sponsored or endorsed by Garmin, and Garmin is not responsible for Howzit, for the coach’s advice or for any support. Garmin data reaches Howzit as Garmin provides it, without any promise from Garmin or from us that it is complete or accurate. Garmin may change or end that access, and we may then have to stop offering the connection.',
    ],
  },
  {
    heading: 'Reporting misuse',
    blocks: [
      `If you see Howzit being misused, or someone else’s data in your account, write to ${HOWZIT_CONTACT_EMAIL}. We look into every report.`,
    ],
  },
  {
    heading: 'Availability and changes',
    blocks: [
      'We work to keep Howzit running, but we do not promise it will always be available or free of errors. We may change or remove features. If we close the service we will give you notice in the app.',
    ],
  },
  {
    heading: 'Ending it',
    blocks: [
      'You can stop at any time by deleting your account from the Profile screen. Deleting your account does not cancel a subscription, so cancel it first in the store you bought it from, the App Store or Google Play. We may end your access if you break these terms.',
    ],
  },
  {
    heading: 'What we are responsible for',
    blocks: [
      'Howzit is provided as it is. To the extent the law allows, we are not liable for indirect or consequential loss, or for decisions you make based on what the coach says. Our total liability to you is limited to what you paid us in the 12 months before the claim.',
      'Nothing in these terms takes away rights you have under the Consumer Protection Act or any other law that cannot be excluded.',
    ],
  },
  {
    heading: 'Changes to these terms',
    blocks: [
      'When we change these terms we update the date at the top. If a change is significant we tell you in the app. Using Howzit after a change means you accept it.',
    ],
  },
  {
    heading: 'Law and disputes',
    blocks: [
      'South African law governs these terms, and the South African courts have jurisdiction. Please write to us first. Most problems can be sorted out by email.',
    ],
  },
];

export function HowzitTermsScreen() {
  return (
    <LegalPage
      title="Howzit terms of use"
      updated={HOWZIT_TERMS_UPDATED}
      intro="The agreement between you and us when you use Howzit."
      sections={SECTIONS}
    />
  );
}
