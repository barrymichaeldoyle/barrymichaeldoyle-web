/**
 * Writes src/data/trmnl.gen.json and public/trmnl/*.png from TRMNL's public
 * recipe list: every plugin published by the account, with the screenshot
 * TRMNL shows for it.
 *
 * When TRMNL cannot be reached it leaves the committed files alone, so a build
 * never fails or hangs because of it.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

import { TRMNL_USER_ID } from '../src/data/repos.ts';

const OUT = path.resolve(import.meta.dirname, '../src/data/trmnl.gen.json');
const SHOTS = path.resolve(import.meta.dirname, '../public/trmnl');

type Recipe = {
  id: number;
  name: string;
  description: string;
  recipe_url: string;
  screenshot_url: string | null;
  stats: { installs: number };
};

type Page = { data: Recipe[]; next_page_url: string | null };

async function get(url: string) {
  const response = await fetch(url, {
    headers: { 'User-Agent': 'site-plugins-script' },
    // Without this a stalled connection would hang the whole build.
    signal: AbortSignal.timeout(20_000),
  });
  if (!response.ok) throw new Error(`TRMNL ${response.status} for ${url}`);
  return response;
}

async function main() {
  const recipes: Recipe[] = [];
  let url: string | null =
    `https://trmnl.com/recipes.json?user_id=${TRMNL_USER_ID}`;
  while (url) {
    const page = (await (await get(url)).json()) as Page;
    recipes.push(...page.data);
    url = page.next_page_url;
  }
  if (recipes.length === 0) throw new Error('TRMNL listed no plugins');

  // Fetch everything before writing anything, so a failure part-way through
  // cannot leave the list and the screenshots out of step.
  const plugins = await Promise.all(
    recipes
      .filter((recipe) => recipe.screenshot_url)
      .sort((a, b) => b.stats.installs - a.stats.installs || a.id - b.id)
      .map(async (recipe) => ({
        plugin: {
          id: recipe.id,
          name: recipe.name,
          description: recipe.description,
          url: recipe.recipe_url,
          screenshot: `/trmnl/${recipe.id}.png`,
        },
        image: Buffer.from(
          await (await get(recipe.screenshot_url!)).arrayBuffer()
        ),
      }))
  );

  mkdirSync(SHOTS, { recursive: true });
  for (const { plugin, image } of plugins) {
    writeFileSync(path.join(SHOTS, `${plugin.id}.png`), image);
  }
  writeFileSync(
    OUT,
    `${JSON.stringify(
      plugins.map(({ plugin }) => plugin),
      null,
      2
    )}\n`
  );
  console.log(`gen-trmnl: wrote ${plugins.length} plugins`);
}

try {
  await main();
} catch (error) {
  // A stale list is better than a failed build: the committed files stay.
  console.warn('gen-trmnl: could not reach TRMNL, keeping the existing files.');
  console.warn(error instanceof Error ? error.message : error);
}
