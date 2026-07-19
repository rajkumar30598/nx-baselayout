import { NextResponse, type NextRequest } from 'next/server';
import { STORAGE_KEYS } from '@org/types/constants';

const LOGIN_PATH = '/';
const HOME_PATH = '/dashboard';

/**
 * Auth guard. Runs on the login route and every app route (see `matcher`):
 * - No token + protected route  → redirect to login.
 * - Has token + on login route  → redirect to the dashboard.
 * Dummy auth: the token is just a cookie set at login. Swap for a real session
 * check later without touching call sites.
 */
export function middleware(request: NextRequest) {
  const token = request.cookies.get(STORAGE_KEYS.auth)?.value;
  const { pathname } = request.nextUrl;
  const isLoginRoute = pathname === LOGIN_PATH;

  if (!token && !isLoginRoute) {
    return NextResponse.redirect(new URL(LOGIN_PATH, request.url));
  }

  if (token && isLoginRoute) {
    return NextResponse.redirect(new URL(HOME_PATH, request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Guard the login route and all app routes; skip Next internals + assets.
  matcher: ['/', '/dashboard/:path*'],
};
