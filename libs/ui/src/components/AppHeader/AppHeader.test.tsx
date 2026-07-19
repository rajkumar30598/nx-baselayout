import { render, screen } from '@testing-library/react';
import { AppHeader } from './AppHeader.js';

describe('AppHeader', () => {
  it('renders the brand and action children', () => {
    render(
      <AppHeader brand={<span>Acme</span>}>
        <button>Logout</button>
      </AppHeader>,
    );
    expect(screen.getByText('Acme')).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Logout' })).toBeTruthy();
  });

  it('shows a menu button and fires onMenuClick', () => {
    const onMenuClick = vi.fn();
    render(<AppHeader onMenuClick={onMenuClick} />);
    screen.getByRole('button', { name: 'Toggle navigation' }).click();
    expect(onMenuClick).toHaveBeenCalled();
  });

  it('omits the menu button when onMenuClick is not provided', () => {
    render(<AppHeader brand={<span>Acme</span>} />);
    expect(
      screen.queryByRole('button', { name: 'Toggle navigation' }),
    ).toBeNull();
  });
});
