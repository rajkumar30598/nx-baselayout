import { LayoutDashboard } from '@org/ui/icons';
import type { SideNavItem } from '@org/ui';

/**
 * Side navigation config for the authenticated app shell. App-local config (not
 * a shared constant) — add a route here and it appears in the sidebar (desktop
 * column + mobile drawer). Typed with the reusable `SideNavItem` contract from
 * `@org/ui`, which `AppSidebar` renders via `@org/ui`'s `SideNav`.
 */
export const sidenavItems: SideNavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
];
