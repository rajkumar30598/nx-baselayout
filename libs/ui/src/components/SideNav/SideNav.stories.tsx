import type { Meta, StoryObj } from '@storybook/react';
import { SideNav } from './SideNav.js';
import { LayoutDashboard, Boxes, UserCircle } from '../../icons/index.js';

const meta: Meta<typeof SideNav> = {
  title: 'Components/Navigation/SideNav',
  component: SideNav,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    activeHref: '/dashboard',
    open: false,
    onClose: () => undefined,
    items: [
      { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { href: '/projects', label: 'Projects', icon: Boxes },
      { href: '/account', label: 'Account', icon: UserCircle },
    ],
  },
};
export default meta;

type Story = StoryObj<typeof SideNav>;

/** Desktop column (resize below `sm` to see the mobile drawer). */
export const Desktop: Story = {};

/** Mobile drawer, forced open. */
export const MobileDrawerOpen: Story = {
  args: { open: true },
};
