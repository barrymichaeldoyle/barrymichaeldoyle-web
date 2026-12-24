const retired = ['/blog', '/cv', '/work-with-me'];

/**
 * True for pages the site used to have. Old links to them still arrive from
 * search results and other sites, so they are sent home instead of to a 404.
 */
export function isRetiredPath(pathname: string): boolean {
  return retired.some(
    (path) => pathname === path || pathname.startsWith(`${path}/`)
  );
}
