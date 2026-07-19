import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../Button/Button.js';
import { Badge } from '../Badge/Badge.js';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from './Card.js';

const meta: Meta<typeof Card> = {
  title: 'Components/Data Display/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    variant: { control: 'select', options: ['elevated', 'outline', 'ghost'] },
  },
};
export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Project Apollo</CardTitle>
          <Badge variant="success">Active</Badge>
        </div>
        <CardDescription>Deployed 2 hours ago to production.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          All systems operational. 42 services healthy.
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">View</Button>
        <Button size="sm" variant="outline">
          Settings
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex gap-4">
      <Card variant="elevated" padding="md" className="w-40">
        Elevated
      </Card>
      <Card variant="outline" padding="md" className="w-40">
        Outline
      </Card>
      <Card variant="ghost" padding="md" className="w-40">
        Ghost
      </Card>
    </div>
  ),
};
