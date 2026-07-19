import Link from 'next/link';
import { Button } from '@org/ui';

/** Root 404 UI — rendered for unmatched routes or `notFound()` calls. */
export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">404</h1>
      <p className="text-sm text-text-secondary">
        This page could not be found.
      </p>
      <Button asChild>
        <Link href="/">Back home</Link>
      </Button>
    </main>
  );
}
