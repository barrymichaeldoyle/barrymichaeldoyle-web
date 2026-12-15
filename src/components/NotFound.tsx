import { Link } from '@tanstack/react-router';
import { sections } from '~/constants';

export function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
      <title>Page Not Found | Barry Michael Doyle</title>
      <meta name="robots" content="noindex" />
      <div className="space-y-6">
        <h1 className="text-6xl font-bold text-muted-foreground">404</h1>
        <p className="text-2xl font-semibold">Page Not Found</p>
        <p className="text-muted-foreground">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <nav aria-label="Suggested pages">
          <ul className="flex list-none flex-wrap justify-center gap-x-6 gap-y-2 p-0">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/" hash={sections.projects}>
                Projects
              </Link>
            </li>
            <li>
              <Link to="/blog/">Blog</Link>
            </li>
            <li>
              <Link to="/cv/">CV</Link>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
