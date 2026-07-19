import { cva, type VariantProps } from 'class-variance-authority';

/** Side-nav item styles — semantic tokens only. */
export const sideNavItem = cva(
  [
    'flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors',
    '[&_svg]:size-4 [&_svg]:shrink-0',
  ],
  {
    variants: {
      active: {
        true: 'bg-primary text-primary-foreground',
        false: 'text-text-secondary hover:bg-muted',
      },
    },
    defaultVariants: { active: false },
  },
);

export type SideNavItemVariantProps = VariantProps<typeof sideNavItem>;
