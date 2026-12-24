/**
 * Writes src/data/activity.gen.json from GitHub: for each project, how many
 * commits it has had this year, when the last one landed and a focus score for
 * the last 30 days. The home page orders its sections by that score.
 *
 * Needs a token that can read the private repos, from GITHUB_TOKEN or the `gh`
 * CLI. Without one it leaves the committed file alone, so a build never fails
 * for lack of a token.
 */
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import path from 'node:path';

import {
  FLINT_REPO,
  GITHUB_LOGIN,
  projectRepos,
  type ProjectId,
} from '../src/data/repos.ts';
import { focusScore } from '../src/lib/focus.ts';

const OUT = path.resolve(import.meta.dirname, '../src/data/activity.gen.json');
const WINDOW_DAYS = 30;

type History = {
  nodes: { committedDate: string }[];
  pageInfo: { hasNextPage: boolean; endCursor: string | null };
};

type RepoResult = {
  isPrivate: boolean;
  defaultBranchRef: {
    target: {
      year: { totalCount: number };
      latest: { nodes: { committedDate: string }[] };
      recent: History;
    };
  } | null;
} | null;

function token(): string | undefined {
  if (process.env.GITHUB_TOKEN) return process.env.GITHUB_TOKEN;
  try {
    return execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim();
  } catch {
    return undefined;
  }
}

async function graphql<T>(
  auth: string,
  query: string,
  variables: Record<string, unknown>
): Promise<T> {
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${auth}`,
      'Content-Type': 'application/json',
      'User-Agent': 'site-activity-script',
    },
    body: JSON.stringify({ query, variables }),
  });
  const body = (await response.json()) as { data?: T; errors?: unknown };
  if (!response.ok || !body.data) {
    throw new Error(
      `GitHub ${response.status}: ${JSON.stringify(body.errors ?? body)}`
    );
  }
  return body.data;
}

const HISTORY = `
  isPrivate
  defaultBranchRef {
    target {
      ... on Commit {
        year: history(since: $sinceYear, author: { id: $id }) { totalCount }
        latest: history(first: 1, author: { id: $id }) { nodes { committedDate } }
        recent: history(since: $sinceWindow, author: { id: $id }, first: 100, after: $after) {
          nodes { committedDate }
          pageInfo { hasNextPage endCursor }
        }
      }
    }
  }`;

async function readRepo(auth: string, repo: string, vars: object) {
  const [owner, name] = repo.split('/');
  const days: Record<string, number> = {};
  let after: string | null = null;
  let first: RepoResult = null;

  do {
    const data: { repository: RepoResult } = await graphql(
      auth,
      `query($owner: String!, $name: String!, $id: ID!, $sinceYear: GitTimestamp!, $sinceWindow: GitTimestamp!, $after: String) {
        repository(owner: $owner, name: $name) { ${HISTORY} }
      }`,
      { ...vars, owner, name, after }
    );
    first ??= data.repository;
    const recent = data.repository?.defaultBranchRef?.target.recent;
    if (!recent) break;
    for (const { committedDate } of recent.nodes) {
      const day = committedDate.slice(0, 10);
      days[day] = (days[day] ?? 0) + 1;
    }
    after = recent.pageInfo.hasNextPage ? recent.pageInfo.endCursor : null;
  } while (after);

  return { repository: first, days };
}

async function main() {
  const auth = token();
  if (!auth) {
    console.warn('gen-activity: no GitHub token, keeping the existing file.');
    return;
  }

  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const sinceYear = `${now.getUTCFullYear()}-01-01T00:00:00Z`;
  const sinceWindow = new Date(
    now.getTime() - WINDOW_DAYS * 86_400_000
  ).toISOString();

  const { user, search } = await graphql<{
    user: { id: string };
    search: { issueCount: number };
  }>(
    auth,
    `
      query ($login: String!, $flint: String!) {
        user(login: $login) {
          id
        }
        search(query: $flint, type: ISSUE) {
          issueCount
        }
      }
    `,
    {
      login: GITHUB_LOGIN,
      flint: `repo:${FLINT_REPO} is:pr is:merged author:${GITHUB_LOGIN}`,
    }
  );

  const projects: Record<string, unknown> = {};
  for (const [id, repo] of Object.entries(projectRepos) as [
    ProjectId,
    string,
  ][]) {
    const { repository, days } = await readRepo(auth, repo, {
      id: user.id,
      sinceYear,
      sinceWindow,
    });
    const target = repository?.defaultBranchRef?.target;
    if (!repository || !target) {
      throw new Error(`gen-activity: could not read ${repo}`);
    }
    projects[id] = {
      isPrivate: repository.isPrivate,
      commitsThisYear: target.year.totalCount,
      lastCommit: target.latest.nodes[0]?.committedDate.slice(0, 10) ?? null,
      focus: focusScore(days, today),
    };
  }

  const activity = {
    generatedOn: today,
    projects,
    flint: { mergedPullRequests: search.issueCount },
  };
  writeFileSync(OUT, `${JSON.stringify(activity, null, 2)}\n`);
  console.log(`gen-activity: wrote ${path.relative(process.cwd(), OUT)}`);
}

await main();
