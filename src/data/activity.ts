import { daysAgoLabel } from '~/lib/focus';

import generated from './activity.gen.json';
import { projectRepos, type ProjectId } from './repos';

type ProjectActivity = {
  isPrivate: boolean;
  commitsThisYear: number;
  /** YYYY-MM-DD, or null for a repo with no commits yet. */
  lastCommit: string | null;
  focus: number;
};

export type Activity = {
  /** The day the figures were read from GitHub, YYYY-MM-DD. */
  generatedOn: string;
  projects: Record<ProjectId, ProjectActivity>;
  flint: { mergedPullRequests: number };
};

export const activity: Activity = generated;

/** Project ids, the one getting the most steady attention lately first. */
export function rankedProjects({ projects }: Activity): ProjectId[] {
  const ids = Object.keys(projectRepos) as ProjectId[];
  // Sorting is stable, so ties keep the order the projects are listed in.
  return ids.sort((a, b) => projects[b].focus - projects[a].focus);
}

/** The "N commits this year" and "Last shipped ..." lines for one project. */
export function projectFacts(
  id: ProjectId,
  { generatedOn, projects } = activity
) {
  const { commitsThisYear, lastCommit } = projects[id];
  return {
    commits: `${commitsThisYear.toLocaleString('en-US')} commits this year`,
    shipped: lastCommit
      ? `Last shipped ${daysAgoLabel(lastCommit, generatedOn)}`
      : undefined,
  };
}
