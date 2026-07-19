import type { ReactNode } from 'react';

export interface AppHeaderProps {
  /** Left-side brand/logo — e.g. your router-linked app name. */
  brand?: ReactNode;
  /**
   * Called when the mobile hamburger is tapped. When provided, a hamburger
   * button is shown on small screens — wire it to your sidebar drawer state.
   */
  onMenuClick?: () => void;
  /** Right-side actions (theme switcher, user menu, logout, …). */
  children?: ReactNode;
  /** Extra classes for the header element. */
  className?: string;
}
