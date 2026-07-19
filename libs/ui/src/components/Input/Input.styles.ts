import { cva, type VariantProps } from 'class-variance-authority';

/** Input styles — semantic tokens only. */
export const inputVariants = cva(
  [
    'flex w-full rounded-md border bg-background text-sm text-foreground',
    'transition-colors placeholder:text-muted-foreground',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'file:border-0 file:bg-transparent file:text-sm file:font-medium',
  ],
  {
    variants: {
      variant: {
        default: 'border-input',
        danger: 'border-danger focus-visible:ring-danger',
      },
      inputSize: {
        sm: 'h-8 px-2.5 py-1',
        md: 'h-10 px-3 py-2',
        lg: 'h-11 px-4 py-2.5 text-base',
      },
    },
    defaultVariants: { variant: 'default', inputSize: 'md' },
  },
);

export type InputVariantProps = VariantProps<typeof inputVariants>;
