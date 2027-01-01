import { describe, expect, it } from 'vitest';

import { byteRange } from '../byteRange';

const ask = (range: string | null) =>
  byteRange(new Response('0123456789'), range);

describe('byteRange', () => {
  it.each([
    ['bytes=0-1', '01', 'bytes 0-1/10'],
    ['bytes=4-', '456789', 'bytes 4-9/10'],
    ['bytes=8-99', '89', 'bytes 8-9/10'],
    ['bytes=-3', '789', 'bytes 7-9/10'],
  ])('sends only the piece for %s', async (range, body, contentRange) => {
    const response = await ask(range);
    expect(response.status).toBe(206);
    expect(response.headers.get('Content-Range')).toBe(contentRange);
    expect(await response.text()).toBe(body);
  });

  it('sends the whole file when no piece is asked for', async () => {
    const response = await ask(null);
    expect(response.status).toBe(200);
    expect(response.headers.get('Accept-Ranges')).toBe('bytes');
    expect(await response.text()).toBe('0123456789');
  });

  it('refuses a piece past the end', async () => {
    const response = await ask('bytes=10-20');
    expect(response.status).toBe(416);
    expect(response.headers.get('Content-Range')).toBe('bytes */10');
  });
});
