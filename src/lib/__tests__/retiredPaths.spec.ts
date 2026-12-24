import { describe, expect, it } from 'vitest';

import { isRetiredPath } from '../retiredPaths';

describe('isRetiredPath', () => {
  it('matches the pages that were removed, with or without a trailing slash', () => {
    for (const path of ['/cv', '/cv/', '/work-with-me/', '/blog/']) {
      expect(isRetiredPath(path)).toBe(true);
    }
  });

  it('matches old blog posts', () => {
    expect(isRetiredPath('/blog/starting-over/')).toBe(true);
  });

  it('leaves live pages and lookalikes alone', () => {
    for (const path of ['/', '/howzit/privacy/', '/sudoku/', '/blogging/']) {
      expect(isRetiredPath(path)).toBe(false);
    }
  });
});
