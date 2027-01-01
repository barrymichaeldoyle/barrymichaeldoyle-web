import { BONK_PRIVACY_UPDATED, BonkEmail, BonkPage } from './BonkPage';

/** Has to match what the game does. The game's repo lists what to check in docs/store/pages.md. */
export function BonkPrivacyScreen() {
  return (
    <BonkPage back={{ to: '/bonk/', label: 'Chess Boxing' }}>
      <h1>Privacy policy</h1>
      <p className="updated">Last updated {BONK_PRIVACY_UPDATED}</p>
      <p className="intro">
        You don’t need an account to play Chess Boxing: Rooks &amp; Hooks. We
        don’t collect your name, email address or contacts, and the game never
        asks your phone where it is, even if you sign in.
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
          last message. We also count how many friend matches start each day,
          with nothing about who played.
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
          <b>Signing in, if you want to.</b> You can sign in with Apple or
          Google to keep your progress on all your phones. The sign-in page is
          theirs. They give us a number that stands for you in this game, and we
          don’t ask them for your name or email address. Our server keeps that
          number, your matches, teeth, looks, level, how many of the day’s
          adverts you’ve used, settings such as your boxer’s made-up name, and
          your friends, so your other phones can fetch them. Apple also gives us
          a key that we only use to tell Apple when you delete your account. An
          account nobody has used for three years is deleted.
        </li>
        <li>
          <b>Game Center and Google Play Games.</b> If your phone is signed in
          to one of these, the game tells it which achievements you’ve earned.
          Apple or Google keeps those, and shows them to others as your settings
          there allow. Nothing from them comes to our server.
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
          type a wrong code, keep your first friend or sign in, our server keeps
          your internet address for up to an hour, only to count tries. Then
          it’s deleted.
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
          <b>Counting fights, if you say yes.</b> The first time you open the
          game, Coach Bonk asks whether he can count your fights. Nothing about
          how you play is counted unless you say yes, and the game plays the
          same either way. If you do, the game sends us:
          <ul>
            <li>
              when you open and leave the game, for how long, and which screen
              you left from
            </li>
            <li>how far you get in the training</li>
            <li>
              each match: the opponent, the cards, the speed, any silly rule,
              who won, how, and how long it took
            </li>
            <li>
              whether looking for a friend worked, but not who the friend is
            </li>
            <li>
              how far you’ve got: your level, how many matches you’ve played,
              how many opponents you’ve beaten or signed, how many looks, teeth
              and gold teeth you have, how much of the game you’ve finished, and
              whether you have the Supporter Pack
            </li>
            <li>when you open the locker, and what you spend gold teeth on</li>
            <li>
              whether you opened an advert or looked at the Supporter Pack, and
              how that went
            </li>
            <li>
              how quickly the game starts and how smoothly it runs, with the
              kind of phone and its system version, such as “iPhone 17, iOS 26”
            </li>
          </ul>
          <p>
            It comes with a random number that the game makes up just for this.
            That number is how we tell that the same phone came back the next
            day. It has nothing to do with your friends, your notifications or
            any other app, and it’s swapped for a new one after 13 months. We
            never send your boxer’s name, and we don’t ask for yours.
          </p>
          <p>
            We use this only to run and improve the game: to find where people
            get stuck, which opponents are unfair and which phones struggle. We
            don’t use it to contact anybody, to choose adverts or to build a
            picture of any one person, and we don’t sell it.
          </p>
          <p>
            <b>To stop,</b> turn off “Share stats” in the settings. The game
            stops at once and throws away the random number and anything it
            hadn’t sent. What was already sent stays, but nothing connects it to
            you or your phone any more. “Forget me” does the same and starts
            again with a new number.
          </p>
        </li>
        <li>
          <b>Adverts.</b> You only see one if you tap a button that offers it:
          “Watch ad” in the locker, or doubling your teeth after a win. They
          come from Google AdMob. Google’s code starts when you open the locker,
          or after a round of boxing, and Google receives things like your
          internet address, which can show roughly what area you’re in, the kind
          of phone you have and how the advert performed. We ask for adverts
          that are suitable for all ages and never personalised, and we tell
          Google to treat every player as a child. In Europe we also tell it
          that it has no permission to keep things on your phone for adverts, so
          it only sends what it calls limited ads. With the Supporter Pack there
          are no adverts, and Google’s advert code doesn’t start the next time
          you open the game.{' '}
          <a href="https://policies.google.com/technologies/partner-sites">
            Google explains how it uses this information
          </a>
          .
        </li>
      </ul>

      <h2>Who else handles it</h2>
      <p>
        Convex runs our server for us, Google provides the adverts, and Apple or
        Google handles signing in, achievements, notifications about friends’
        calls, payments and refunds. Like most internet services, they may keep
        technical logs for a while, and their computers may be in another
        country. We don’t sell your information.
      </p>
      <p>
        PostHog keeps the stats for us, on computers in the European Union. Like
        any website, it sees your internet address when your phone connects.
        We’ve set it not to keep the address or work out where you are. It keeps
        the stats for about two years, then deletes them.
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
      <p>
        If you’re under 16, ask a grown-up before you say yes to counting
        fights. We don’t know how old anybody is, and nothing we get says who
        you are. Parents can turn it off in the settings, or write to{' '}
        <BonkEmail /> with questions.
      </p>

      <h2 id="delete">Deleting your account</h2>
      <p>
        In Chess Boxing: Rooks &amp; Hooks, open Settings, then About, then
        “Forget me”. This closes your account at once and deletes what’s in it
        from our server: the number from Apple or Google, your matches, teeth,
        looks, level and friends. A long list of matches can take a few minutes,
        a record that you’ve just signed in goes within the hour, and the
        messages of a friend match go about six hours after the last one. Your
        teeth and looks stay on the phone you’re holding until you delete the
        game.
      </p>
      <p>
        If you don’t have the game any more, write to <BonkEmail />. We don’t
        know your name or email address, so the surest way is to install the
        game, sign in and delete it there. Achievements belong to Apple or
        Google, and a purchase stays with the store that sold it. Signing out
        only takes the account off that phone.
      </p>

      <h2>Questions, or something you want deleted</h2>
      <p>
        Write to <BonkEmail />. You can ask what we hold about you, ask us to
        delete it, or complain. To delete what our server holds about you or
        your phone, open Settings, then About, then “Forget me”. In South Africa
        you can also complain to the Information Regulator, and elsewhere to
        your local data protection authority.
      </p>

      <h2>Changes</h2>
      <p>When this policy changes, the date at the top changes too.</p>
    </BonkPage>
  );
}
