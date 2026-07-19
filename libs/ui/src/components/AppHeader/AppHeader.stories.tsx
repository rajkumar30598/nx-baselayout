import type { Meta, StoryObj } from '@storybook/react';
import { AppHeader } from './AppHeader.js';
import { Button } from '../Button/index.js';
import { Boxes, LogOut, UserCircle } from '../../icons/index.js';

const meta: Meta<typeof AppHeader> = {
  title: 'Components/Navigation/AppHeader',
  component: AppHeader,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    onMenuClick: () => undefined,
    brand: (
      <a
        href="#"
        className="flex items-center gap-2 font-semibold tracking-tight"
      >
        <Boxes className="size-6 text-primary" />
        <span>Acme Inc</span>
      </a>
    ),
  },
};
export default meta;

type Story = StoryObj<typeof AppHeader>;

export const Default: Story = {
  render: (args) => (
    <AppHeader {...args}>
      <span className="flex items-center gap-2 text-sm text-text-secondary">
        <UserCircle className="size-5" />
        <span className="hidden sm:inline">Admin</span>
      </span>
      <Button variant="ghost" size="sm">
        <LogOut className="size-4" />
        <span className="hidden sm:inline">Logout</span>
      </Button>
    </AppHeader>
  ),
};
