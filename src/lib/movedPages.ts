const moved: Record<string, string> = {
  '/bonk': 'https://chessbox.ing/',
  '/bonk/help': 'https://chessbox.ing/help/',
  '/bonk/privacy': 'https://chessbox.ing/privacy/',
};

/**
 * Where a Chess Boxing page lives now. Released copies of the game open the old
 * addresses, so these have to keep working for as long as anybody has one.
 *
 * `/bonk/server.json` is left alone on purpose. The game looks for it here if
 * its own server, on chessbox.ing, is ever gone.
 */
export function movedPageUrl(pathname: string): string | undefined {
  const path = pathname.replace(/\/+$/, '');
  return Object.hasOwn(moved, path) ? moved[path] : undefined;
}
