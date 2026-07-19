import { cn } from '../../utils/cn/index.js';
import { sideNavItem } from './SideNav.styles.js';
import type { SideNavProps } from './SideNav.types.js';

/**
 * SideNav — presentational side navigation for an app shell. Renders a fixed
 * column on desktop and a slide-in drawer on mobile. Prop-driven and reusable:
 * pass the items, the active path, and the drawer open/close state, and inject
 * your router's link via `LinkComponent`. No routing or app state inside.
 */
export function SideNav({
  items,
  activeHref,
  open,
  onClose,
  LinkComponent = 'a',
  className,
}: SideNavProps) {
  const nav = (
    <nav className="flex flex-col gap-1">
      {items.map(({ href, label, icon: Icon }) => {
        const active = activeHref === href || activeHref.startsWith(`${href}/`);
        return (
          <LinkComponent
            key={href}
            href={href}
            onClick={onClose}
            className={sideNavItem({ active })}
          >
            <Icon />
            {label}
          </LinkComponent>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop: static column */}
      <aside
        className={cn(
          'hidden w-56 shrink-0 border-r border-border p-4 sm:block',
          className,
        )}
      >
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
          onClick={onClose}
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
