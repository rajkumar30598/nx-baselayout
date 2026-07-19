import type { ReactNode } from 'react';

export interface AppFooterProps {
  /** Left-side content — e.g. a copyright line. */
  children?: ReactNode;
  /** Right-side content — e.g. a version string. */
  right?: ReactNode;
  /** Extra classes for the footer element. */
  className?: string;
}
