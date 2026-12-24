const DAY_MS = 86_400_000;

/**
 * How much attention a project has had lately, from its commits per day.
 *
 * Each day counts by the square root of its commits, so one 60-commit day is
 * worth about as much as four 4-commit days rather than fifteen of them. Days
 * fade with a half-life, so last week counts for more than last month.
 */
export function focusScore(
  commitsByDay: Record<string, number>,
  today: string,
  halfLifeDays = 10
): number {
  const todayMs = Date.parse(`${today}T00:00:00Z`);
  let score = 0;

  for (const [day, commits] of Object.entries(commitsByDay)) {
    const daysAgo = Math.round(
      (todayMs - Date.parse(`${day}T00:00:00Z`)) / DAY_MS
    );
    if (daysAgo < 0 || commits <= 0) continue;
    score += Math.sqrt(commits) * 0.5 ** (daysAgo / halfLifeDays);
  }

  return Math.round(score * 10) / 10;
}

/** "today", "yesterday" or "12 days ago", counted between two YYYY-MM-DD days. */
export function daysAgoLabel(day: string, today: string): string {
  const days = Math.max(
    0,
    Math.round(
      (Date.parse(`${today}T00:00:00Z`) - Date.parse(`${day}T00:00:00Z`)) /
        DAY_MS
    )
  );
  if (days === 0) return 'today';
  if (days === 1) return 'yesterday';
  return `${days} days ago`;
}
