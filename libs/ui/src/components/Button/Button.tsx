import { forwardRef } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { Loader2 } from '../../icons/index.js';
import { cn } from '../../utils/cn/index.js';
import { buttonVariants } from './Button.styles.js';
import type { ButtonProps } from './Button.types.js';

/**
 * Button — the primary interactive control.
 *
 * Presentation only: props in, events out. No routing, data, or business
 * logic. Consumes semantic design tokens exclusively.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={asChild ? undefined : disabled || loading}
        aria-busy={loading || undefined}
        {...props}
      >
        {/* Slot requires a single child, so skip the spinner when asChild. */}
        {asChild ? (
          children
        ) : (
          <>
            {loading ? <Loader2 className="animate-spin" aria-hidden /> : null}
            {children}
          </>
        )}
      </Comp>
    );
  },
);

Button.displayName = 'Button';
