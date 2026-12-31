import { BONK_PRIVACY_UPDATED, BonkEmail, BonkPage } from './BonkPage';

/** Has to match what the game does. The game's repo lists what to check in docs/store/pages.md. */
export function BonkPrivacyScreen() {
  return (
    <BonkPage back={{ to: '/bonk/', label: 'Chess Boxing' }}>
      <h1>Privacy policy</h1>
      <p className="updated">Last updated {BONK_PRIVACY_UPDATED}</p>
      <p className="intro">
        Chess Boxing: Rooks &amp; Hooks has no accounts, and we don’t collect
        your name, email address, contacts or location.
      </p>
      <p>
        The game is made by Barry Michael Doyle, who is “we” on this page. Your
        matches, teeth, looks and settings are saved on your phone. Deleting the
        game deletes them there, though your phone’s own backups may keep a
        copy.
      </p>

      <h2>When the game uses the internet</h2>
      <ul>
        <li>
          <b>Opening the game.</b> It asks our server whether there’s an update
          and for a few game settings. If the server can’t be reached, it looks
          on this website for a new address. Neither question says who you are.
        </li>
        <li>
          <b>Playing a friend.</b> Our server passes messages between your two
          phones: a name the game made up for you, how your boxer looks, and
          your moves and fights. A match is deleted about six hours after its
          last message.
        </li>
        <li>
          <b>Keeping a friend.</b> If you ask to keep somebody as a friend, our
          server stores a random ID for your phone, your boxer’s made-up name
          and looks, who your friends are and when you last had the game open.
          Friends can see whether you’re playing now. Removing a friend deletes
          the friendship from our server, and removing your last one deletes the
          rest too, within a day at most. Anything unused for a year is deleted.
        </li>
        <li>
          <b>Friends’ calls while the game is closed.</b> If you turn on “Friend
          fights”, Apple or Google gives your phone an address for
          notifications, and our server keeps it. When a friend calls, we send
          Apple or Google that address and a short message with your friend’s
          made-up name. Unless you turn off “Quiet nights”, our server also
          keeps how many hours your phone’s clock is from universal time, so
          nobody’s call wakes you. Both are deleted when you next open the game
          with the switch off, or when you remove your last friend.
        </li>
        <li>
          <b>Stopping people guessing codes.</b> When you start a friend match,
          type a wrong code or keep your first friend, our server keeps your
          internet address for up to an hour, only to count tries. Then it’s
          deleted.
        </li>
        <li>
          <b>Buying the Supporter Pack.</b> Apple or Google takes the payment.
          When you open the game, it asks the store on your phone what the pack
          costs and whether you’ve bought it, and your phone remembers the
          answer. Nothing about it goes to our server. Apple or Google tells us
          that a sale was made, with things like the price, the country or area,
          and an order number. We never see your card details.
        </li>
        <li>
          <b>Adverts.</b> You only see one if you tap a button that offers it:
          “Watch ad” in the locker, or doubling your teeth after a win. They
          come from Google AdMob. Google’s code starts when you open the locker,
          or after a round of boxing, and Google receives things like your
          internet address, the kind of phone you have and how the advert
          performed. We ask for adverts that are suitable for all ages and never
          personalised, and we tell Google to treat every player as a child.
          With the Supporter Pack there are no adverts, and Google’s advert code
          doesn’t start the next time you open the game.{' '}
          <a href="https://policies.google.com/technologies/partner-sites">
            Google explains how it uses this information
          </a>
          .
        </li>
      </ul>

      <h2>Who else handles it</h2>
      <p>
        Convex runs our server for us, Google provides the adverts, and Apple or
        Google delivers notifications about friends’ calls and handles payments
        and refunds. Like most internet services, they may keep technical logs
        for a while, and their computers may be in another country. We don’t
        sell your information.
      </p>

      <h2>Your phone’s features</h2>
      <ul>
        <li>
          <b>Daily reminders</b> are made by your phone, and only if you say
          yes. Nothing about them is sent to us. Friends’ calls are different,
          and are covered above.
        </li>
        <li>
          <b>Sharing a picture</b> opens your phone’s share menu. We don’t see
          where it goes.
        </li>
        <li>The game doesn’t use your camera, microphone or location.</li>
      </ul>

      <h2>Children</h2>
      <p>
        The game is made to be safe if a child picks it up: no chat, no typed
        names and no personalised adverts. There’s one thing to buy, the
        Supporter Pack. Apple or Google handles it, so you can have your phone
        ask you before a child buys anything. It’s paid for once, nothing in it
        is random, and it doesn’t help anyone win.
      </p>

      <h2>Questions, or something you want deleted</h2>
      <p>
        Write to <BonkEmail />. You can ask what we hold about you, ask us to
        delete it, or complain. To delete everything our server holds about your
        phone straight away, open Settings, then About, then “Forget me”. In
        South Africa you can also complain to the Information Regulator, and
        elsewhere to your local data protection authority.
      </p>

      <h2>Changes</h2>
      <p>When this policy changes, the date at the top changes too.</p>
    </BonkPage>
  );
}
