'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@org/ui';
import { useSidebar } from '@/providers/sidebar-provider';
import { sidenavItems } from '@/config';

/**
 * App-wide side navigation for the authenticated shell. Renders as a fixed
 * column on desktop and a slide-in drawer on mobile (driven by the shared
 * sidebar state). Client component: reads the active route to highlight links.
 */
export function AppSidebar() {
  const pathname = usePathname();
  const { open, setOpen } = useSidebar();

  const nav = (
    <nav className="flex flex-col gap-1">
      {sidenavItems.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={cn(
              'flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors',
              active
                ? 'bg-primary text-primary-foreground'
                : 'text-text-secondary hover:bg-muted',
            )}
          >
            <Icon className="size-4" />
            {label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop: static column */}
      <aside className="hidden w-56 shrink-0 border-r border-border p-4 sm:block">
        {nav}
      </aside>

      {/* Mobile: slide-in drawer + backdrop */}
      <div
        className={cn(
          'fixed inset-0 z-40 sm:hidden',
          open ? 'pointer-events-auto' : 'pointer-events-none',
        )}
        aria-hidden={!open}
      >
        <div
          className={cn(
            'absolute inset-0 bg-foreground/40 transition-opacity duration-200',
            open ? 'opacity-100' : 'opacity-0',
          )}
          onClick={() => setOpen(false)}
        />
        <aside
          className={cn(
            'absolute left-0 top-0 h-full w-64 border-r border-border bg-background p-4 shadow-lg transition-transform duration-200',
            open ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          {nav}
        </aside>
      </div>
    </>
  );
}
