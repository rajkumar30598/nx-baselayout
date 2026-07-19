import { cva, type VariantProps } from 'class-variance-authority';

/** Card container styles — semantic tokens only. */
export const cardVariants = cva(
  'rounded-lg bg-surface text-surface-foreground',
  {
    variants: {
      variant: {
        elevated: 'shadow-md',
        outline: 'border border-border',
        ghost: '',
      },
      padding: {
        none: '',
        sm: 'p-3',
        md: 'p-5',
        lg: 'p-7',
      },
    },
    defaultVariants: { variant: 'outline', padding: 'none' },
  },
);

export type CardVariantProps = VariantProps<typeof cardVariants>;
