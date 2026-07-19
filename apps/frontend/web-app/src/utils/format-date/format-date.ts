/**
 * App-local pure helper. Keep helpers here only while they're specific to this
 * app — once reused across apps, extract them into a shared lib.
 */

/** Format an ISO 8601 string as a short, locale-aware date (e.g. "12 Mar 2026"). */
export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
