import { API } from '@org/types/constants';

/**
 * Base URL of the `@org/core-api` backend. Reads `NEXT_PUBLIC_API_URL` so it
 * works in both server and browser bundles; falls back to local dev.
 */
export function getApiBaseUrl(
  env: Record<string, string | undefined> = typeof process !== 'undefined'
    ? process.env
    : {},
): string {
  return (
    env.NEXT_PUBLIC_API_URL ??
    `http://localhost:${API.defaultPort}/${API.globalPrefix}`
  );
}
