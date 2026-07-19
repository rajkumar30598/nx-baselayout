import { LayoutDashboard, type LucideIcon } from '@org/ui/icons';

/**
 * Side navigation config for the authenticated app shell. App-local config (not
 * a shared constant) — add a route here and it appears in the sidebar (desktop
 * column + mobile drawer). The inline item type stays here because it references
 * the `@org/ui/icons` `LucideIcon` type, which must not leak into `@org/types`.
 */
export const sidenavItems: { href: string; label: string; icon: LucideIcon }[] =
  [{ href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard }];
