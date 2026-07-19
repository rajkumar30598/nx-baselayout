import { cva, type VariantProps } from 'class-variance-authority';

/** Badge styles — semantic tokens only. */
export const badgeVariants = cva(
  [
    'inline-flex items-center gap-1 rounded-full border font-medium',
    'transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
    '[&_svg]:size-3 [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        default: 'border-transparent bg-secondary text-secondary-foreground',
        primary: 'border-transparent bg-primary text-primary-foreground',
        success: 'border-transparent bg-success text-success-foreground',
        warning: 'border-transparent bg-warning text-warning-foreground',
        danger: 'border-transparent bg-danger text-danger-foreground',
        outline: 'border-border text-foreground',
      },
      size: {
        sm: 'px-2 py-0.5 text-xs',
        md: 'px-2.5 py-0.5 text-sm',
      },
    },
    defaultVariants: { variant: 'default', size: 'sm' },
  },
);

export type BadgeVariantProps = VariantProps<typeof badgeVariants>;
