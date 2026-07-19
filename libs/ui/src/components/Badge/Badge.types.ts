import type { HTMLAttributes } from 'react';
import type { BadgeVariantProps } from './Badge.styles.js';

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>, BadgeVariantProps {
  /** Render as the child element (Radix `Slot`). */
  asChild?: boolean;
}
