import { render, screen } from '@testing-library/react';
import { AppFooter } from './AppFooter.js';

describe('AppFooter', () => {
  it('renders left and right content', () => {
    render(<AppFooter right={<span>v1.0.0</span>}>© Acme</AppFooter>);
    expect(screen.getByText('© Acme')).toBeTruthy();
    expect(screen.getByText('v1.0.0')).toBeTruthy();
  });

  it('omits the right slot when not provided', () => {
    const { container } = render(<AppFooter>© Acme</AppFooter>);
    // only the left slot div exists inside the inner row
    expect(container.querySelectorAll('footer > div > div')).toHaveLength(1);
  });
});
