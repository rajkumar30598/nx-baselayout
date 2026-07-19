'use client';

import { Button } from '@org/ui';

/**
 * Root error boundary. Must be a Client Component. Next passes the thrown error
 * and a `reset()` to retry rendering the segment.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-24 text-center">
      <h1 className="text-2xl font-semibold tracking-tight">
        Something went wrong
      </h1>
      <p className="max-w-md text-sm text-text-secondary">{error.message}</p>
      <Button onClick={reset}>Try again</Button>
    </main>
  );
}
