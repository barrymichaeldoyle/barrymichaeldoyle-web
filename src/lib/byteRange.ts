/**
 * Cuts a whole file down to the piece a browser asked for. Cloudflare's static
 * assets ignore Range, and Safari won't play a video from a host that does.
 */
export async function byteRange(
  whole: Response,
  range: string | null
): Promise<Response> {
  const headers = new Headers(whole.headers);
  headers.set('Accept-Ranges', 'bytes');

  const match = /^bytes=(\d*)-(\d*)$/.exec(range ?? '');
  if (whole.status !== 200 || !match || (!match[1] && !match[2])) {
    return new Response(whole.body, { status: whole.status, headers });
  }

  const bytes = await whole.arrayBuffer();
  const size = bytes.byteLength;
  const [, from, to] = match;
  // "-500" means the last 500 bytes.
  const start = from ? Number(from) : Math.max(0, size - Number(to));
  const end = from && to ? Math.min(Number(to), size - 1) : size - 1;

  if (start > end) {
    headers.delete('Content-Length');
    headers.set('Content-Range', `bytes */${size}`);
    return new Response(null, { status: 416, headers });
  }

  headers.set('Content-Length', String(end - start + 1));
  headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  return new Response(bytes.slice(start, end + 1), { status: 206, headers });
}
