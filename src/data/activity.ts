import generated from './activity.gen.json';
import { projectRepos, type ProjectId } from './repos';

type ProjectActivity = {
  /** See `focusScore`. Higher means more steady work lately. */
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
