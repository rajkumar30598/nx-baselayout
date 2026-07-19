import { render, screen } from '@testing-library/react';
import { Badge } from './Badge.js';

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText('New')).toBeTruthy();
  });

  it('applies the variant token classes', () => {
    render(<Badge variant="danger">Error</Badge>);
    expect(screen.getByText('Error').className).toContain('bg-danger');
  });

  it('supports asChild', () => {
    render(
      <Badge asChild>
        <a href="/tag">tag</a>
      </Badge>,
    );
    expect(screen.getByRole('link', { name: 'tag' }).getAttribute('href')).toBe(
      '/tag',
    );
  });
});
