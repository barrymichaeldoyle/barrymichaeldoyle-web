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
      'Play them once with a room code, then both tap “Keep as friend” at the end. After that they’re on your Friend screen, and you can challenge them whenever you both have the game open.',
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
      'Only by restoring a full backup of your old phone. The game has no accounts, so we can’t move them for you.',
  },
  {
    question: 'How do I turn off reminders?',
    answer: 'Open Settings, then Reminders.',
  },
];

export function BonkHelpScreen() {
  return (
    <BonkPage back={{ to: '/bonk/', label: 'Chess Boxing' }}>
      <h1>Help</h1>
      <p className="intro">For Chess Boxing: Bonk’s Gambit.</p>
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
