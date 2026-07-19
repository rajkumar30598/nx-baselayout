import type { InputHTMLAttributes } from 'react';
import type { InputVariantProps } from './Input.styles.js';

export interface InputProps
  extends
    Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>,
    InputVariantProps {
  /** Marks the field invalid (sets `aria-invalid` and danger styling). */
  invalid?: boolean;
}
