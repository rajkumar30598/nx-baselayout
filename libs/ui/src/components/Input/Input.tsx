import { forwardRef } from 'react';
import { cn } from '../../utils/cn/index.js';
import { inputVariants } from './Input.styles.js';
import type { InputProps } from './Input.types.js';

/** Input — single-line text field. Presentation only; controlled by the app. */
export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { className, variant, inputSize, invalid, type = 'text', ...props },
    ref,
  ) => {
    return (
      <input
        ref={ref}
        type={type}
        aria-invalid={invalid || undefined}
        className={cn(
          inputVariants({ variant: invalid ? 'danger' : variant, inputSize }),
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = 'Input';
