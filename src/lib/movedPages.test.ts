import { describe, expect, it } from 'vitest';

import { movedPageUrl } from './movedPages';

describe('movedPageUrl', () => {
  it('sends the Chess Boxing pages to chessbox.ing, with or without a slash', () => {
    expect(movedPageUrl('/bonk')).toBe('https://chessbox.ing/');
    expect(movedPageUrl('/bonk/')).toBe('https://chessbox.ing/');
    expect(movedPageUrl('/bonk/help/')).toBe('https://chessbox.ing/help/');
    expect(movedPageUrl('/bonk/privacy')).toBe('https://chessbox.ing/privacy/');
  });

  it('leaves the game’s rescue file and everything else here', () => {
    for (const path of [
      '/',
      '/bonk/server.json',
      '/bonkers/',
      '/app-ads.txt',
    ]) {
      expect(movedPageUrl(path)).toBeUndefined();
    }
  });
});
