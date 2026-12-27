<a href="https://barrymichaeldoyle.com"><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/out/hero.png" width="100%" alt="Barry Michael Doyle. Software engineer. Always building something: apps, games and open source dev tools. Buffer Commit Award winner. On the Flint committer team." /></a>

[**Explore barrymichaeldoyle.com**](https://barrymichaeldoyle.com/) · The projects I’ve worked on most lately move to the top each day.

<p>
  <a href="https://barrymichaeldoyle.com/#howzit"><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/out/howzit.png" width="49%" alt="Howzit: Health Coach. Tell it what you ate. It does the counting. In closed testing." /></a>
  <a href="https://barrymichaeldoyle.com/#gpp"><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/out/gpp.png" width="49%" alt="Grand Prix Picks. Predict the F1 Top 5, session by session." /></a>
  <a href="https://barrymichaeldoyle.com/#sudoku"><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/out/sudoku.png" width="49%" alt="Offline Sudoku. Classic puzzles. Works offline. No ads while you solve." /></a>
  <a href="https://barrymichaeldoyle.com/#dispatchlet"><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/out/dispatchlet.png" width="49%" alt="Dispatchlet. Finds stories on your topic and writes your Buffer posts. Buffer Commit Award winner." /></a>
  <a href="https://barrymichaeldoyle.com/#trmnl-plugins"><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/out/trmnl-plugins.png" width="49%" alt="TRMNL plugins. Plugins for the e-ink screen on your desk: Formula 1 Race Weekend, Obsidian Screens, Daily Bread: Bible Verses and AdMob Earnings." /></a>
  <a href="https://barrymichaeldoyle.com/#trmnl"><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/out/trmnl-games.png" width="49%" alt="TRMNL Games. Games that play themselves on your TRMNL: Desk Crawler and Idle Angler." /></a>
  <a href="https://barrymichaeldoyle.com/#report-buddy"><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/out/report-buddy.png" width="49%" alt="Report Buddy. From raw test scores to a neuropsychological report." /></a>
  <a href="https://barrymichaeldoyle.com/#mealy"><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/out/mealy.png" width="49%" alt="Mealy. Dinner, sorted for the week." /></a>
  <a href="https://barrymichaeldoyle.com/#patch-pulse"><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/out/patch-pulse.png" width="49%" alt="Patch Pulse. Keep a pulse on your npm dependencies, from the CLI, VS Code, Slack or Discord." /></a>
  <a href="https://barrymichaeldoyle.com/#flint"><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/out/flint.png" width="49%" alt="On the committer team at Flint, a fast, friendly linter for JavaScript and TypeScript." /></a>
</p>

<p>
  <a href="https://x.com/barrymdoyle"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/icons/x-dark.svg" /><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/icons/x-light.svg" width="22" height="22" alt="X" /></picture></a>&nbsp;&nbsp;
  <a href="https://www.linkedin.com/in/barry-michael-doyle-11369683/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/icons/linkedin-dark.svg" /><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/icons/linkedin-light.svg" width="22" height="22" alt="LinkedIn" /></picture></a>&nbsp;&nbsp;
  <a href="mailto:barry@barrymichaeldoyle.com"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/icons/email-dark.svg" /><img src="https://raw.githubusercontent.com/barrymichaeldoyle/barrymichaeldoyle/master/cards/icons/email-light.svg" width="22" height="22" alt="Email" /></picture></a>&nbsp;&nbsp;
</p>

<details>
<summary>Run and maintain the site</summary>

### Local development

Use Node.js 22 or later and the pnpm version in [package.json](package.json).

```bash
pnpm install
pnpm dev
```

### How it stays current

`pnpm gen:activity` reads each project's commits from GitHub and writes
`src/data/activity.gen.json`: a focus score for the last 30 days. The home page
orders its sections by that score, so steady recent work rises to the top.

The script uses `GITHUB_TOKEN`, or the `gh` CLI's token when that is not set.
The token must be able to read the private project repos.

`pnpm gen:trmnl` reads the plugins published on TRMNL from its public recipe
list and writes `src/data/trmnl.gen.json` and the screenshots in
`public/trmnl/`. A newly published plugin appears on the site by itself.

`pnpm build` runs both first. When a token is missing or a service cannot be
reached, the build keeps the committed files.

`.github/workflows/refresh.yml` rebuilds and deploys once a day. It needs the
`ACTIVITY_GITHUB_TOKEN`, `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`
repository secrets.

`.github/workflows/preview.yml` uploads each pull request as an undeployed
Worker version and comments its preview URL. It uses the same secrets.

To add a project, register its repo in `src/data/repos.ts`, build its section
in `src/screens/Home/sections.tsx` and map it in `src/screens/Home/Home.tsx`.
See [DESIGN.md](DESIGN.md) for the hero tiles and project styling.

The README uses the [profile artwork](https://github.com/barrymichaeldoyle/barrymichaeldoyle/tree/master/cards).
Each card links to a section ID, so the links work even when the order changes.

### Pages that must keep their URLs

`/howzit/`, `/howzit/privacy/`, `/howzit/terms/`, `/sudoku/` and
`/app-ads.txt` are linked from the App Store and from inside the apps.

### Deployment

The site runs on Cloudflare Workers through the official Cloudflare Vite plugin.

```bash
pnpm build
pnpm preview
pnpm deploy
```

`pnpm deploy` requires an authenticated Wrangler session. Configure the
production custom domains and the `www` to apex redirect in Cloudflare after
the Worker has been verified on its `workers.dev` URL.

</details>
