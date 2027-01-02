# Design

## The idea

The home page is a workshop tour. Barry's own frame opens and closes it, and
every project in between is shown in that project's real colours, type and
artwork. Sections change look with a hard cut. Nothing is unified on purpose.

## Barry's frame

Used for the hero, the footer, the fixed name and the not-found page.

- Ground: `#062436`, lit by the blue of the profile photo (`#1c5a82`).
- Text: `#f2f7fa`, secondary `#cfe0ea`.
- Type: Bricolage Grotesque. Name at weight 800, tight; bio at 400.
- The hero is only as tall as what is in it, so the first project shows
  underneath. The name fills the top line. Below it, the portrait and bio
  sit on the left and "Always building" sits directly above the project
  tiles on the right. A rule separates the social icons and the two
  mentions from the rest of the hero.
- At 760px and below, the phrase and tiles span the full width below the
  portrait and bio. At 600px and below, the name stacks with the social
  icons beside it. Only the mentions remain below the rule.
- The photo is small, in a round frame with a white ring. A new photo should
  keep a blue background in the same range.
- "something!" is spelled by ten tiles, one per project
  of his own, each letter in that project's typeface and colours. Each tile
  links to its section and glides there. The letters are outlines in
  `src/screens/Home/letters.ts`; when a project is added or dropped, the word
  has to be rethought. The X, LinkedIn and YouTube banners use the
  same tiles.
- A hovered tile glows from behind the row, so the glow never covers the
  letters beside it. A dark tile also takes a tint of its own ink.
- The favicon and `public/apple-touch-icon.png` are the B of the name over four
  of the project colours, on the hero's navy.
- `public/og.png` is the hero captured at 1200 by 630. Capture it again when
  the hero changes.
- The footer sits on `#0e0e0d`.

## Project sections

Each section takes its palette and type from the product itself. Check the
product before changing one.

| Section          | Ground                     | Accent                            | Type                          |
| ---------------- | -------------------------- | --------------------------------- | ----------------------------- |
| Chess Boxing     | purple `#35284a`           | mustard `#f4b41a`, red `#e5383b`  | Noto Sans, 900                |
| Howzit           | `#000`                     | orange `#ff7a2e`, green `#a8f000` | system sans, 800              |
| Grand Prix Picks | night `#1b1911`            | lime `#d4ff3f`                    | Rubik                         |
| Offline Sudoku   | `#ffe68e`                  | green `#103624`                   | Fredoka                       |
| TRMNL plugins    | paper `#f2efe9`            | orange `#f8654b`                  | Inter                         |
| TRMNL Games      | `#15122b`                  | gold `#ffd166`                    | Pixelify Sans, Press Start 2P |
| Dispatchlet      | `#121614`                  | pine `#5cc9a8`                    | Schibsted Grotesk             |
| Report Buddy     | sky `#f0f9ff` to `#dbeafe` | `#0369a1`                         | Noto Sans                     |
| Mealy            | `#faf7f0`                  | basil `#2d5a3d`, tomato `#c8442c` | Fraunces, Inter               |
| Patch Pulse      | `#020403`                  | mint `#25ed9c`                    | Inter                         |
| Flint            | navy `#0b1628`             | ember `#f58a3a`                   | Platypi                       |

## Rules

- Sections are ordered by recent focus, read from GitHub. The page never
  explains the ordering.
- Chess Boxing is pinned to the top, above the ranked projects, because Barry
  asked for it there.
- It is the top of chessbox.ing: the logo over a full-width ring, with a live
  fight that visitors can join (`src/screens/Home/arena`). A still picture
  stands in until the fight loads, and for reduced motion. The trailer opens
  over the page: its phone swings up into place, and drops away when closed.
- Flint is a role, not a project, so it has a fixed place after the projects.
- Every section has one main action and a line of facts beside it.
- Where a project's code lives sits at the right end of the section's header
  row, on the same line as its brand, never on a row of its own. Closed
  projects say "Closed source" there.
  Say what is true today: a thing in beta or not released is labelled so.
- On screens under 1000px a section is only as tall as its content.
  No commit counts or dates.
- Past the hero, a tab hanging from the top edge carries the portrait, name
  and social icons, in the colours of the section under it. Its border is that
  section's accent (`--accent` on the section), and a shadow lifts it off the
  page.
- TRMNL plugins live inside the TRMNL section, listed from TRMNL's recipe list.
- Example content that is not real product data is labelled as an example.
- No employer, no location, no blog, no "work with me".
- The Howzit and Sudoku pages wear their own product's look, and their wording
  is factual and legal. Restyle freely; change words only with Barry.
- Each project's artwork has one movement of its own, taken from what the
  project is: the podium is called from fifth to first, ink settles into the
  e-ink screens (no refresh flash), the run fills in, the campfire burns. It
  plays once as it scrolls into view (`useArrivals`, and "Arrivals" in
  `app.css`). Never a shared fade. Headings and copy hold still, and reduced
  motion shows the finished state. Chess Boxing is the exception: its logo
  lands, and its ring keeps moving until it is paused or out of view.
- No line ends on a lone word. Names and phrases that belong together ("Rooks &
  Hooks") are wrapped in `.nb`; short labels use `text-wrap: balance`. Check at
  320, 390 and 768 wide.
- TRMNL screens sit in white TRMNL cases drawn in CSS to the proportions of
  TRMNL's own line drawings (`TrmnlDevice`): the OG for 800 by 480 plugin
  screens, the X for the 4:3 game screens.
- Hover and focus change colour, and a button also glows in its own colour.
  Nothing lifts or grows.
- Links are never underlined. A main action is a filled button, a secondary
  link is set in the section's accent and fills in with it on hover (a link to
  code carries the GitHub logo), a link in running text takes the accent colour, and
  social links are icons.
- Fonts are self-hosted through `@fontsource` packages.
