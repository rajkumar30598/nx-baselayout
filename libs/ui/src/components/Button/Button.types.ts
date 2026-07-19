import type { ButtonHTMLAttributes } from 'react';
import type { ButtonVariantProps } from './Button.styles.js';

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, ButtonVariantProps {
  /**
   * Render as the child element (Radix `Slot`) instead of a `<button>`.
   * Useful for wrapping links: `<Button asChild><a href="…">…</a></Button>`.
   */
  asChild?: boolean;
  /** Show a spinner and disable interaction. */
  loading?: boolean;
}
