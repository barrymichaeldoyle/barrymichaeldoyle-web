# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Whoever looks Barry up: someone who clicked a profile link on X, GitHub or
LinkedIn, or who uses one of his products and wants to know who made it and
what else he makes. (Inferred: Barry did not single out one audience. Developers
and indie builders are the most likely visitors.)

A second, narrower group: app store reviewers and app users who land directly
on a product's support, privacy or terms page.

## Product Purpose

A personal site that shows what Barry is building right now and what he has
shipped. It replaces a CV-shaped portfolio. Success is a visitor leaving with
an accurate picture of the range and pace of the work, and a link to something
real they can open.

## Positioning

The site is a workshop, not a CV. Its content is the work itself, ordered by
real activity: the projects with the most recent commits come first, and that
order changes on its own as Barry's focus moves between projects. Chess Boxing
is pinned above them for its launch.

## Operating Context

- Linked from the bio on X, GitHub and LinkedIn, all of which carry the same
  one-line bio.
- Rebuilt on a schedule from the GitHub API so it stays current when nothing is
  written by hand.
- Short dated build notes ("the log") are written by Barry and double as the
  source for social posts.

## Capabilities and Constraints

- Stack: TanStack Start, React 19, Tailwind 4, prerendered and deployed to
  Cloudflare Workers. (Inferred: kept from the existing repo.)
- Projects carry a status: active, maintained or shelved.
- Private repositories count toward activity. None of Barry's GitHub activity is
  employer work. Private projects are described by hand and never link to the
  repo.
- No employer is named anywhere, and no employment history is shown.
- No location in the positioning.
- No blog and no links to dev.to or Medium until there is a new writing plan.
- No "work with me", hiring or freelance intake.
- Pages for apps without their own domain must keep their URLs and their
  factual and legal content: `/howzit/`, `/howzit/privacy/`, `/howzit/terms/`,
  `/sudoku/`, `/bonk/`, `/bonk/help/`, `/bonk/privacy/` and
  `/app-ads.txt`. Their look may change freely.

## Brand Commitments

- Name: Barry Michael Doyle.
- Bio, used verbatim everywhere: "Software engineer. Always building something:
  apps, games and open source dev tools."
- Voice: first person, plain, specific. Words are Barry's own; nothing reads as
  generated filler.

## Evidence on Hand

- GitHub activity for 2026: 3,601 commits, of which 864 in private repositories.
- Projects with live products: Grand Prix Picks (grandprixpicks.com), TRMNL
  Games (trmnlgames.com), Howzit, Offline Sudoku, Report Buddy
  (report-buddy.com), Dispatchlet, Mealy.
- Open source tools: Patch Pulse, MSW Panel, Convex Inspect,
  supabase-react-query-codegen, investec-openapi, TRMNL plugins, Obsidian TRMNL
  Screens. Contributor to Flint and trmnlp.
- Photos: `public/profile.webp`, `public/barry.webp`.
- Not on hand: project screenshots, and any written log entries. Do not
  fabricate user numbers, revenue or testimonials.

## Product Principles

1. The work is the content. Show the things, not claims about the person.
2. Stay current without effort. Anything that can come from real activity
   should, so the site never goes stale between hand-written updates.
3. The order follows where the work actually is. The one exception is Chess
   Boxing, which Barry pinned to the top for its launch.
4. Nothing employer-shaped. No titles, timelines or company names.
5. Written parts sound like one person talking.

## Accessibility & Inclusion

WCAG AA contrast, full keyboard access with visible focus, one h1 per page and
reduced motion respected.
