import { Link } from '@tanstack/react-router';

export function NotFound() {
  return (
    <section className="panel lost">
      <title>Page not found | Barry Michael Doyle</title>
      <meta name="robots" content="noindex" />
      <h1>That page isn&apos;t here.</h1>
      <p>It may have moved, or it may have been taken down.</p>
      <Link to="/">See what I&apos;m building</Link>
    </section>
  );
}
