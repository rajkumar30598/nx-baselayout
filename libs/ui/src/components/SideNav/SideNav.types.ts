import type { ElementType } from 'react';
import type { LucideIcon } from '../../icons/index.js';

/** A single side-navigation entry. */
export interface SideNavItem {
  /** Route the item navigates to (also used for active matching). */
  href: string;
  /** Visible label. */
  label: string;
  /** Leading icon (from `@org/ui/icons`). */
  icon: LucideIcon;
}

export interface SideNavProps {
  /** Navigation entries, rendered top to bottom. */
  items: SideNavItem[];
  /** The currently active path (e.g. from your router) — used to highlight. */
  activeHref: string;
  /** Whether the mobile drawer is open. */
  open: boolean;
  /** Called when the drawer should close (backdrop click / item tap). */
  onClose: () => void;
  /**
   * Link component used to render each item — inject your framework's link
   * (e.g. Next.js `<Link>`) for client-side navigation. Receives `href`,
   * `className`, `onClick`, `children`. Defaults to a plain `<a>`.
   */
  LinkComponent?: ElementType;
  /** Extra classes for the desktop column. */
  className?: string;
}
