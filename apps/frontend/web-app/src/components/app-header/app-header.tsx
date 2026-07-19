'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AppHeader as UIAppHeader, Button } from '@org/ui';
import { Boxes, LogOut, UserCircle } from '@org/ui/icons';
import { APP_NAME } from '@org/types/constants';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { useSidebar } from '@/providers/sidebar-provider';
import { clearAuthToken } from '@/utils/auth';

/**
 * Authenticated app-shell header — thin app wrapper around the reusable
 * `@org/ui` `AppHeader`. Injects the app-specific bits (brand link, sidebar
 * toggle, theme control, user chip, logout); routing and auth stay in the app.
 */
export function AppHeader() {
  const { toggle } = useSidebar();
  const router = useRouter();

  function logout() {
    clearAuthToken();
    router.push('/');
  }

  return (
    <UIAppHeader
      onMenuClick={toggle}
      brand={
        <Link
          href="/dashboard"
          className="flex items-center gap-2 font-semibold tracking-tight"
        >
          <Boxes className="size-6 text-primary" />
          <span>{APP_NAME}</span>
        </Link>
      }
    >
      <ThemeSwitcher />
      <span className="flex items-center gap-2 text-sm text-text-secondary">
        <UserCircle className="size-5" />
        <span className="hidden sm:inline">Admin</span>
      </span>
      <Button variant="ghost" size="sm" onClick={logout} aria-label="Log out">
        <LogOut className="size-4" />
        <span className="hidden sm:inline">Logout</span>
      </Button>
    </UIAppHeader>
  );
}
