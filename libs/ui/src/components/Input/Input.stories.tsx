import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input.js';

const meta: Meta<typeof Input> = {
  title: 'Components/Inputs/Input',
  component: Input,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  args: { placeholder: 'you@example.com' },
  argTypes: {
    inputSize: { control: 'select', options: ['sm', 'md', 'lg'] },
    invalid: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  decorators: [
    (Story) => (
      <div className="w-72">
        <Story />
      </div>
    ),
  ],
};
export default meta;

type Story = StoryObj<typeof Input>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <Input {...args} inputSize="sm" placeholder="Small" />
      <Input {...args} inputSize="md" placeholder="Medium" />
      <Input {...args} inputSize="lg" placeholder="Large" />
    </div>
  ),
};

export const States: Story = {
  render: (args) => (
    <div className="flex flex-col gap-3">
      <Input {...args} placeholder="Default" />
      <Input {...args} disabled placeholder="Disabled" />
      <Input {...args} invalid defaultValue="not-an-email" />
    </div>
  ),
};
