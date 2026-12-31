import { HOWZIT_OPERATOR, HOWZIT_PRIVACY_UPDATED } from './legal';
import { LegalPage, type LegalSection } from './LegalPage';

const SECTIONS: LegalSection[] = [
  {
    heading: 'Who we are',
    blocks: [
      `Howzit: Health Coach is operated by ${HOWZIT_OPERATOR}, a company registered in South Africa. Where this policy says “we”, it means that company. We are the responsible party under the Protection of Personal Information Act (POPIA).`,
    ],
  },
  {
    heading: 'AI transparency statement',
    blocks: [
      'Howzit’s coach is an AI model, Claude, made by Anthropic. It writes every coach reply, estimates the energy and protein in your food and suggests training and meal plans. No person writes or checks those replies. They can be wrong, and they are general guidance, not medical advice.',
      'The app asks for your permission before anything is sent to Anthropic. The screen lists what is sent, and the coach does not reply unless you agree. You can change your answer at any time in Profile, under AI and your data. If you stop, nothing more is sent.',
      'The coach sees what you tell it and what you log. It sees data from Apple Health or Garmin Connect only if you connect them. Before your Garmin data is shared with the coach, the app asks for your explicit consent, and nothing is shared from Garmin until you agree.',
      'You can withdraw that consent at any time. Open Profile and choose Disconnect Garmin, or remove Howzit under Connected Apps in Garmin Connect. Either way Garmin stops sending your data, the coach stops seeing it and we delete the daily figures we hold from Garmin.',
      'We do not use your data, or your conversations with the coach, to train or improve AI models, and neither does Anthropic. Your Garmin data is never used to test or benchmark AI, and the coach does not save it in its notes about you.',
      'Coach replies that draw on your Garmin data are insights derived in part from Garmin device-sourced data.',
    ],
  },
  {
    heading: 'What we collect',
    blocks: [
      {
        list: [
          'Your account details. Your email address and the sign-in method you chose. Our sign-in provider, Clerk, holds these and your password. We never see your password.',
          'What you tell us about yourself. Your name, if your Apple or Google account shares one or you add it, your sex, year of birth, height, weight, activity level and goal, and whether you are pregnant or breastfeeding if you choose to say. If you choose to answer them, how you sleep and whether you drink alcohol or smoke, with anything you add in your own words. The app uses these to work out your daily targets.',
          'What you log. The food you eat, your workouts, your weigh-ins, the events you are training for and your training plans.',
          'Apple Health data, only if you connect Apple Health, which the app offers when you set up and on the Profile screen. Your active energy, steps, sleep, resting heart rate and heart rate variability for each day, starting with the four weeks before you connect. Your workouts and weigh-ins from the same period, which are added to your log. Your height, date of birth and sex, read once on your phone to fill in the set-up questions. We store only the answers you then confirm, and we keep your year of birth, not the date. Howzit reads these and never writes to Apple Health. Disconnecting deletes the daily figures we hold. Workouts and weigh-ins already added to your log stay there until you remove them or delete your account. We do not use any of this for advertising and do not sell it.',
          'Garmin Connect data, only if you connect Garmin on the Profile screen and agree to share it with the coach. Your daily steps, active energy and resting heart rate, your sleep, your overnight heart rate variability, your workouts, with the name of the Garmin device that recorded them, and your weigh-ins. Garmin sends these to us as your watch syncs, from the time you connect, and you choose in Garmin’s own screens which kinds to share. Workouts and weigh-ins are added to your log. Howzit writes to Garmin only when you ask it to put a planned workout on your watch: it sends that workout’s name, exercises, sets, weights and rests, and its day, and it deletes the workout from Garmin if you remove it from your plan. You need to allow workout import for this in Garmin’s own screens. Disconnecting deletes the daily figures we hold and tells Garmin to stop sending them. Workouts and weigh-ins already added to your log stay there until you remove them or delete your account. We do not use any of this for advertising and do not sell it.',
          'Your conversation with the coach. The messages you send, the photos you attach, the replies, and the short notes the coach keeps about you, such as an allergy or a food you avoid. You can read those notes on the Profile screen.',
          'Access tokens for AI assistants, only if you connect one. A name you choose, the last four characters, when it was made and when it was last used. We store a one-way fingerprint of each token, never the token itself.',
          'Reminder settings and a push token. The token is an address for your phone that lets a reminder reach it.',
          'Your plan. Whether you are on the free plan, the trial or Plus, and when a paid period ends. Apple takes the payment on an iPhone, and Google takes it on Android. We never see your card details.',
          'Technical records. Our backend providers log the usual server data: IP address, the function requested and the time. For each coach reply we also store which AI model wrote it and what it cost us.',
          'Crash reports. If the app crashes or hits an error, it sends a report with the error, where in the app it happened, the app version and your phone’s model and system version (iOS or Android). A report holds nothing you typed, logged or photographed, and it is not tied to your account.',
        ],
      },
      'Some of this is information about your health. We collect it only because you give it to us, and we use it only to coach you.',
      'We do not collect your location. There are no usage analytics and no advertising trackers in Howzit. When you dictate a message, your phone turns the speech into text. The audio never reaches us.',
    ],
  },
  {
    heading: 'Why we use it',
    blocks: [
      {
        list: [
          'To run your account, keep your log and show you your progress. Our legal basis is the contract you accept by using Howzit.',
          'To write the coach’s replies. Health information is used for this with your consent, which the app asks for before the coach is sent anything. You can withdraw that consent in Profile, under AI and your data, or by deleting the information or your account.',
          'To send the reminders you switch on.',
          'To know which plan you are on and apply its limits.',
          'To find and fix crashes, keep the service running and investigate abuse. Our legal basis is our legitimate interest in a working, safe service.',
        ],
      },
      'We do not sell your information, and we do not use it for advertising.',
    ],
  },
  {
    heading: 'How the AI coach works',
    blocks: [
      'The coach is an AI model made by Anthropic. When you send a message, we send Anthropic that message, any photo attached to it, your recent conversation, your profile, your recent log, your Apple Health and Garmin figures and imported workouts and weigh-ins if you have connected them and the coach’s notes about you. Anthropic returns the reply.',
      'Anthropic processes this on our behalf. Under its commercial terms it does not use what we send to train its models. It may keep requests for a limited time to check for abuse.',
      'No person at Howzit reads your conversation unless you ask us to for support.',
      'When the coach replies while the app is closed, the notification can show what it said, which may include information about your health. The text passes through Expo and then Apple or Google to reach your phone, and it can appear on your lock screen. The app tells you before this starts. You can turn it off at any time on the Profile screen, under Reminders, and notifications then say only that the coach has replied. Your phone’s own settings can also hide the text until you unlock it.',
      'When you send feedback from the Profile screen, we receive your message, the kind you picked, the app version and your phone’s system version, and your email address if you leave “Let us reply” on. It arrives in our email inbox so we can read it and reply. We keep a copy with your account, deleted when you delete your account, and delete the email once we have dealt with it.',
      'When the coach cannot help with something, because the app lacks a feature or something went wrong, it may write a short report for us, such as “wanted to track water, the app has no way to”. The coach is told to leave out your name and anything else that identifies you or your health. We read these reports in a weekly email to decide what to build or fix. They are deleted with your account.',
      'What the AI decides. The coach writes its replies, estimates the energy and protein in food you describe or photograph, logs what you tell it to log, and suggests training and meal plans. Your daily targets come from a fixed formula in our code. The coach changes them only when you ask it to, and our code refuses targets below safe limits. Estimates can be wrong, and every one can be changed or removed in the app. The coach gives general fitness and nutrition guidance. It does not diagnose, treat or replace a doctor.',
      'You choose what it sees. Device data reaches the coach only after you connect a source, and disconnecting stops it at once. Deleting a log entry, a coach note or your account removes it from what the coach is sent.',
    ],
  },
  {
    heading: 'AI assistants you connect',
    blocks: [
      'You can let an AI assistant you already use, such as Claude or Grok, read and change your Howzit data. You connect it from Profile, AI assistants, either by signing in through Clerk when the assistant asks or by giving it an access token you make in the app. Nothing reaches an assistant until you connect it.',
      'A connected assistant can read your profile, targets, recent log, plans and the coach’s notes about you. It can do what the coach can do for you: log, change and delete food, workouts and weigh-ins, change your goal and targets, add and remove plans, routines and events, add or remove the coach’s notes, put a planned workout on your Garmin watch and send messages to the coach on your behalf. It cannot see your photos, your email address or your payment details, and it cannot delete your account.',
      'What an assistant receives is then held by the company that runs it, under that company’s own terms and privacy policy, not ours. Choose an assistant you trust with health information.',
      'You can disconnect at any time. Revoke the token on the AI assistants screen, or remove Howzit in the assistant’s own settings. A revoked token stops working at once. Deleting your account revokes every token.',
    ],
  },
  {
    heading: 'Who else processes it',
    blocks: [
      'We use a small number of providers. Each one handles only what its job needs.',
      {
        list: [
          'Clerk, for sign-in. It holds your email address and password.',
          'Convex, for our database and file storage. It holds everything you put in the app.',
          'Anthropic, for the coach’s replies, as described above.',
          'Resend, which emails us the coach’s weekly reports and the feedback you send from the app. It receives the text of those reports, and your feedback with the details listed above.',
          'RevenueCat, for subscriptions. It receives an anonymous account identifier and your purchase records from Apple or Google. It does not receive your name, your email address or anything you log.',
          'Apple, for payment on an iPhone and for delivering notifications to an iPhone, with their text.',
          'Google, for providing the app on Android through Google Play, for payment there and for delivering notifications to an Android phone, with their text.',
          'Garmin, only if you connect it. Garmin sends us the data you chose to share, we send Garmin a planned workout when you ask us to, and we tell Garmin when you disconnect or delete your account. Garmin’s own privacy policy covers what it holds about you.',
          'Expo, for sending push notifications. It receives your push token and the text of the notification, which can include what the coach said, as described above.',
          'Sentry, for crash reports, as described above.',
        ],
      },
      'These providers store and process data in the United States and other countries outside South Africa. We use providers that commit to protecting it to a standard comparable to POPIA.',
    ],
  },
  {
    heading: 'How long we keep it',
    blocks: [
      'We keep your information for as long as you have an account. You can delete your account in the app at any time: open Profile and choose Delete account. That removes your profile, your log, your conversation, your photos and the coach’s notes from our database straight away, tells Garmin to stop sending your data if you connected it, and then removes your sign-in.',
      'Server logs held by our providers expire on their own schedules, usually within 30 days. Apple, Google and RevenueCat keep purchase records as the law and their own policies require.',
    ],
  },
  {
    heading: 'Your rights',
    blocks: [
      {
        list: [
          'See what we hold about you. Most of it is visible in the app, and you can ask us for a copy.',
          'Correct it. You can edit your details, targets and log in the app.',
          'Delete it, as described above.',
          'Object to how we use it, or withdraw your consent.',
          'Complain to the Information Regulator of South Africa at inforegulator.org.za if you think we have handled your information wrongly. If you live in the EU or the UK, you can complain to your local data protection authority.',
        ],
      },
      'We would like the chance to fix a problem first, so please write to us.',
    ],
  },
  {
    heading: 'How we protect it',
    blocks: [
      'Data travels over encrypted connections and is encrypted where it is stored. Every request to our backend checks who you are, and you can only read your own data. No system is perfectly secure. If a breach affects you, we will tell you and the Information Regulator as the law requires.',
    ],
  },
  {
    heading: 'Children',
    blocks: [
      'Howzit is for adults. Do not use it if you are under 18. We do not knowingly collect information from children, and we delete it if we learn we have.',
    ],
  },
  {
    heading: 'Changes to this policy',
    blocks: [
      'When we change this policy we update the date at the top. If a change affects how we use your information in a way you would not expect, we tell you in the app before it takes effect.',
    ],
  },
];

export function HowzitPrivacyScreen() {
  return (
    <LegalPage
      title="Howzit privacy policy"
      updated={HOWZIT_PRIVACY_UPDATED}
      intro="What Howzit collects, why, who processes it and how to get it deleted."
      sections={SECTIONS}
    />
  );
}
