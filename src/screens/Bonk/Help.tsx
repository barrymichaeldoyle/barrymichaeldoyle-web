import { BonkEmail, BonkPage } from './BonkPage';

const answers = [
  {
    question: 'How do I play?',
    answer: 'Open Settings, then How to play. It takes about two minutes.',
  },
  {
    question: 'My friend’s code doesn’t work',
    answer:
      'Codes last 15 minutes. Make a new one, and check that you both have the latest version of the game.',
  },
  {
    question: 'How do I add a friend?',
    answer:
      'Play them once with a room code, then both tap “Keep as friend” at the end. After that they’re on your Friend screen, and you can challenge them whenever they have the game open. If they’ve turned on “Friend fights” in their reminders, you can call them when it’s closed too.',
  },
  {
    question: 'My friend is much better than me',
    answer:
      'Ask them to go easy on you. The chess piece next to their Fight button lets them start without a horse or their queen, and in softer gloves. You both need the latest version of the game.',
  },
  {
    question: 'The advert button is missing',
    answer:
      'It only shows when an advert is ready, and there are two a day at most.',
  },
  {
    question: 'I watched an advert and got no teeth',
    answer:
      'Teeth are paid once the advert has played to the end. Leaving early pays nothing, and doesn’t use one up.',
  },
  {
    question: 'Can I move my teeth to a new phone?',
    answer:
      'Only by restoring a full backup of your old phone. The game has no accounts, so we can’t move them for you. Friends don’t move with it, so play them once more with a room code.',
  },
  {
    question: 'How do I turn off reminders?',
    answer:
      'Open Settings, then Reminders. You can turn each kind on or off, and Quiet nights stops friends’ calls between 9pm and 8am.',
  },
  {
    question: 'How do I delete what you know about me?',
    answer:
      'Open Settings, then About, then Forget me. Our server deletes your friends and everything else it has about your phone. Your teeth and looks stay on the phone.',
  },
];

export function BonkHelpScreen() {
  return (
    <BonkPage back={{ to: '/bonk/', label: 'Chess Boxing' }}>
      <h1>Help</h1>
      <p className="intro">For Chess Boxing: Rooks &amp; Hooks.</p>
      {answers.map(({ question, answer }) => (
        <section key={question}>
          <h2>{question}</h2>
          <p>{answer}</p>
        </section>
      ))}
      <section>
        <h2>Something else?</h2>
        <p>
          Write to <BonkEmail /> and say which phone you have.
        </p>
      </section>
    </BonkPage>
  );
}
