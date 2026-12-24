/**
 * The GitHub repo behind each ranked project section on the home page.
 * `scripts/gen-activity.ts` reads commit activity for these.
 */
export const projectRepos = {
  howzit: 'barrymichaeldoyle/howzit',
  gpp: 'barrymichaeldoyle/GrandPrixPicks',
  sudoku: 'barrymichaeldoyle/sudoku-offline',
  trmnl: 'barrymichaeldoyle/trmnl-games',
  dispatchlet: 'barrymichaeldoyle/dispatchlet',
  reportBuddy: 'barrymichaeldoyle/report-buddy',
  mealy: 'barrymichaeldoyle/mealy',
  patchPulse: 'barrymichaeldoyle/patch-pulse',
} as const;

export type ProjectId = keyof typeof projectRepos;

export const GITHUB_LOGIN = 'barrymichaeldoyle';
export const FLINT_REPO = 'flint-fyi/flint';

/** The account on trmnl.com that the plugins are published under. */
export const TRMNL_USER_ID = 45777;
