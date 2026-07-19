import type { Meta, StoryObj } from '@storybook/react';
import { AppFooter } from './AppFooter.js';

const meta: Meta<typeof AppFooter> = {
  title: 'Components/Navigation/AppFooter',
  component: AppFooter,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: {
    children: '© 2026 Acme Inc. All rights reserved.',
    right: 'v0.0.1',
  },
};
export default meta;

type Story = StoryObj<typeof AppFooter>;

export const Default: Story = {};

export const LeftOnly: Story = {
  args: { right: undefined },
};
