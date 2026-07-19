'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SideNav } from '@org/ui';
import { useSidebar } from '@/providers/sidebar-provider';
import { sidenavItems } from '@/config';

/**
 * Authenticated app-shell side navigation — thin app wrapper around the
 * reusable `@org/ui` `SideNav`. Injects the app's nav config, the active route
 * (from the router), the shared drawer state, and Next's `<Link>`.
 */
export function AppSidebar() {
  const pathname = usePathname();
  const { open, setOpen } = useSidebar();

  return (
    <SideNav
      items={sidenavItems}
      activeHref={pathname}
      open={open}
      onClose={() => setOpen(false)}
      LinkComponent={Link}
    />
  );
}
