import appStoreBadge from '~/assets/app-store-badge.svg';
import googlePlayBadge from '~/assets/google-play-badge.png';

/** The stores' own badges, each a link to the app's listing. */
export function StoreBadges({
  appStore,
  playStore,
}: {
  appStore?: string;
  playStore?: string;
}) {
  return (
    <span className="stores">
      {appStore && (
        <a className="store" href={appStore}>
          <img
            src={appStoreBadge}
            alt="Download on the App Store"
            width={120}
            height={40}
          />
        </a>
      )}
      {playStore && (
        <a className="store" href={playStore}>
          <img
            src={googlePlayBadge}
            alt="Get it on Google Play"
            width={564}
            height={168}
          />
        </a>
      )}
    </span>
  );
}
