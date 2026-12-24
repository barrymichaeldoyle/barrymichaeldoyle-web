import { describe, expect, it } from 'vitest';

import { daysAgoLabel, focusScore } from '../focus';

describe('focusScore', () => {
  const today = '2026-12-23';

  it('ranks steady work above a single burst of the same size', () => {
    const steady = Object.fromEntries(
      Array.from({ length: 10 }, (_, i) => [
        `2026-12-${String(14 + i).padStart(2, '0')}`,
        6,
      ])
    );
    const burst = { '2026-12-23': 60 };

    expect(focusScore(steady, today)).toBeGreaterThan(focusScore(burst, today));
  });

  it('counts recent days for more than old ones', () => {
    expect(focusScore({ '2026-12-23': 4 }, today)).toBe(2);
    expect(focusScore({ '2026-12-13': 4 }, today)).toBe(1);
  });

  it('ignores days after today and days with no commits', () => {
    expect(focusScore({ '2026-12-24': 9, '2026-12-20': 0 }, today)).toBe(0);
  });
});

describe('daysAgoLabel', () => {
  it('names today and yesterday, then counts days', () => {
    expect(daysAgoLabel('2026-12-23', '2026-12-23')).toBe('today');
    expect(daysAgoLabel('2026-12-22', '2026-12-23')).toBe('yesterday');
    expect(daysAgoLabel('2026-11-14', '2026-12-23')).toBe('39 days ago');
  });
});
