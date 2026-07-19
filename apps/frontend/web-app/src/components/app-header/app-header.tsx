'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@org/ui';
import { Boxes, LogOut, Menu, UserCircle } from '@org/ui/icons';
import { APP_NAME } from '@org/types/constants';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { useSidebar } from '@/providers/sidebar-provider';
import { clearAuthToken } from '@/utils/auth';

/**
 * App-wide top bar for the authenticated shell. Hamburger (mobile) + brand on
 * the left; theme control, user chip and logout on the right. Presentational
 * app chrome — lives in the app, not `@org/ui`.
 */
export function AppHeader() {
  const { toggle } = useSidebar();
  const router = useRouter();

  function logout() {
    clearAuthToken();
    router.push('/');
  }

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur">
      <div className="flex h-14 items-center justify-between gap-2 px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="sm:hidden"
            onClick={toggle}
            aria-label="Toggle navigation"
          >
            <Menu className="size-5" />
          </Button>
          <Link
            href="/dashboard"
            className="flex items-center gap-2 font-semibold tracking-tight"
          >
            <Boxes className="size-6 text-primary" />
            <span>{APP_NAME}</span>
          </Link>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeSwitcher />
          <span className="flex items-center gap-2 text-sm text-text-secondary">
            <UserCircle className="size-5" />
            <span className="hidden sm:inline">Admin</span>
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            aria-label="Log out"
          >
            <LogOut className="size-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
