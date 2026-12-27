# Design

## The idea

The home page is a workshop tour. Barry's own frame opens and closes it, and
every project in between is shown in that project's real colours, type and
artwork. Sections change look with a hard cut. Nothing is unified on purpose.

## Barry's frame

Used for the hero, the closing list, the fixed name and the not-found page.

- Ground: `#062436`, lit by the blue of the profile photo (`#1c5a82`).
- Text: `#f2f7fa`, secondary `#cfe0ea`.
- Type: Bricolage Grotesque. Name at weight 800, tight; bio at 400.
- The hero is only as tall as what is in it, so the first project shows
  underneath. It is three bands on one left and one right edge. Top: the
  portrait and "Software engineer.", with the social icons at the right.
  Middle: the name edge to edge, then "Always building" and the word, also edge
  to edge. Bottom: "Apps, games and open source dev tools.", with the two
  mentions at the right.
- "Always building" and the word after it are one phrase: the two words are
  set at weight 800, as large as the letters in the tiles and on their
  baseline.
- On phones (600px and under) the name stacks and the portrait sits in the
  space beside it; the phrase runs from the left edge above tiles at full
  width.
- The photo is small, in a round frame with a white ring. A new photo should
  keep a blue background in the same range.
- The word "something" is spelled by nine tiles, one per project
  of his own, each letter in that project's typeface and colours. Each tile
  links to its section and glides there. The letters are outlines in
  `src/screens/Home/letters.ts`; when a project is added or dropped, the word
  has to be rethought. The X and LinkedIn banners use the same tiles.
- `public/og.png` is the hero captured at 1200 by 630. Capture it again when
  the hero changes.
- The closing list sits on `#0e0e0d` with `#33332f` rules.

## Project sections

Each section takes its palette and type from the product itself. Check the
product before changing one.

| Section          | Ground                     | Accent                            | Type                          |
| ---------------- | -------------------------- | --------------------------------- | ----------------------------- |
| Howzit           | `#000`                     | orange `#ff7a2e`, green `#a8f000` | system sans, 800              |
| Grand Prix Picks | lime `#d4ff3f`             | ink `#101113`                     | Archivo, IBM Plex Mono        |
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
- Hover and focus change colour, and a button also glows in its own colour.
  Nothing lifts or grows.
- Links are never underlined. A main action is a filled button, a secondary
  link is set in the section's accent and fills in with it on hover (a link to
  code carries the GitHub logo), a link in running text takes the accent colour, and
  social links are icons.
- Fonts are self-hosted through `@fontsource` packages.
