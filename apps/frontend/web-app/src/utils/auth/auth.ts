import { STORAGE_KEYS } from '@org/types/constants';

const KEY = STORAGE_KEYS.auth;
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

/**
 * Auth token stored in a cookie (not localStorage) so the Next.js middleware —
 * which runs on the edge and can only read cookies — can guard routes. Dummy
 * auth for now; swap the token for a real one from the API later.
 */
export function setAuthToken(token: string): void {
  document.cookie = `${KEY}=${encodeURIComponent(token)}; path=/; max-age=${MAX_AGE}; samesite=lax`;
}

export function getAuthToken(): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${KEY}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

export function clearAuthToken(): void {
  document.cookie = `${KEY}=; path=/; max-age=0`;
}
