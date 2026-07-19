import { render, screen } from '@testing-library/react';
import { Card, CardHeader, CardTitle, CardContent } from './Card.js';

describe('Card', () => {
  it('renders composed sections', () => {
    render(
      <Card>
        <CardHeader>
          <CardTitle>Title</CardTitle>
        </CardHeader>
        <CardContent>Body</CardContent>
      </Card>,
    );
    expect(screen.getByRole('heading', { name: 'Title' })).toBeTruthy();
    expect(screen.getByText('Body')).toBeTruthy();
  });

  it('applies variant + padding token classes', () => {
    render(
      <Card variant="elevated" padding="lg" data-testid="card">
        x
      </Card>,
    );
    const el = screen.getByTestId('card');
    expect(el.className).toContain('shadow-md');
    expect(el.className).toContain('p-7');
  });
});
