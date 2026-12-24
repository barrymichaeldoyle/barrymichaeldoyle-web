![CodeRabbit Pull Request Reviews](https://img.shields.io/coderabbit/prs/github/barrymichaeldoyle/barrymichaeldoyle-web?utm_source=oss&utm_medium=github&utm_campaign=barrymichaeldoyle%2Fbarrymichaeldoyle-web&labelColor=171717&color=FF570A&link=https%3A%2F%2Fcoderabbit.ai&label=CodeRabbit+Reviews)

# barrymichaeldoyle.com

A showcase of what Barry is building. The home page is one long scroll where
each project gets a section in its own colours and type.

## How it stays current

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

To add a project, add its repo to `src/data/repos.ts` and its section to
`src/screens/Home/sections.tsx`.

## Pages that must keep their URLs

`/howzit/`, `/howzit/privacy/`, `/howzit/terms/`, `/sudoku/` and
`/app-ads.txt` are linked from the App Store and from inside the apps.

## Deployment

The site runs on Cloudflare Workers through the official Cloudflare Vite plugin.

```bash
pnpm build
pnpm preview
pnpm deploy
```

`pnpm deploy` requires an authenticated Wrangler session. Configure the
production custom domains and the `www` to apex redirect in Cloudflare after
the Worker has been verified on its `workers.dev` URL.
