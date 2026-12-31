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
      'It only shows when an advert is ready, and there are two a day at most. With the Supporter Pack there’s no advert to watch: the button says “Free teeth” instead, twice a day.',
  },
  {
    question: 'I watched an advert and got no teeth',
    answer:
      'Teeth are paid once the advert has played to the end. Leaving early pays nothing, and doesn’t use one up.',
  },
  {
    question: 'Can I move my teeth to a new phone?',
    answer:
      'Yes. On the old phone, open Settings, then Account, and sign in with Apple or Google. Then sign in the same way on the new one. Your matches, teeth, looks, level and friends all come with you, even between iPhone and Android. If you never signed in and the old phone is gone, only a full backup of it can bring them back.',
  },
  {
    question: 'What’s in the Supporter Pack?',
    answer:
      'A pair of shorts, a boxing ring and a coach that nobody else has, and the two daily advert rewards without the adverts. You pay once. It won’t help you win.',
  },
  {
    question: 'I paid, but the pack hasn’t turned up',
    answer:
      'Close the game and open it again while you’re online. If it’s still missing, open the locker, tap the Supporter Pack, then “Bought it before?”. Check that your phone is signed in to the App Store or Google Play with the account that paid.',
  },
  {
    question: 'It says it’s waiting for the OK',
    answer:
      'Somebody still has to approve the payment, or it hasn’t cleared yet. You haven’t got the pack until then. On Android, open the game within three days of paying, or Google sends the money back.',
  },
  {
    question: 'Does the pack move to a new phone?',
    answer:
      'Yes, by itself, if you use the same Apple or Google account. It can’t move between iPhone and Android, because each store only knows about its own sales.',
  },
  {
    question: 'How do I get my money back?',
    answer:
      'Apple and Google handle refunds. On iPhone, go to reportaproblem.apple.com. On Android, find the order in your Google Play payment history. The pack goes away when the money comes back.',
  },
  {
    question: 'How do I turn off reminders?',
    answer:
      'Open Settings, then Reminders. You can turn each kind on or off, and Quiet nights stops friends’ calls between 9pm and 8am.',
  },
  {
    question: 'What does “Share stats” do?',
    answer:
      'It lets us count things like which opponents win too often and which phones run slowly, so we can fix them. It never includes your name. Turn it on or off whenever you like. The game plays the same.',
  },
  {
    question: 'How do I delete what you know about me?',
    answer:
      'Open Settings, then About, then Forget me. Our server deletes your account, your friends and everything else it has about you. Your teeth and looks stay on the phone.',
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
