import type { ReactNode } from 'react';

/** Props for the app-wide page header component. */
export interface PageHeaderProps {
  title: string;
  description?: string;
  /** Optional trailing action (button, link, menu). */
  action?: ReactNode;
}
