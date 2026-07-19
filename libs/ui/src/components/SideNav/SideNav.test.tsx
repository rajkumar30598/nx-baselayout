import { render, screen } from '@testing-library/react';
import { SideNav } from './SideNav.js';
import { LayoutDashboard } from '../../icons/index.js';

const items = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/settings', label: 'Settings', icon: LayoutDashboard },
];

describe('SideNav', () => {
  it('renders every item', () => {
    render(
      <SideNav
        items={items}
        activeHref="/dashboard"
        open={false}
        onClose={vi.fn()}
      />,
    );
    // rendered in both the desktop column and the mobile drawer
    expect(screen.getAllByText('Dashboard').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Settings').length).toBeGreaterThan(0);
  });

  it('highlights the active item', () => {
    render(
      <SideNav
        items={items}
        activeHref="/dashboard"
        open={false}
        onClose={vi.fn()}
      />,
    );
    const link = screen.getAllByText('Dashboard')[0].closest('a');
    expect(link?.className).toContain('bg-primary');
  });

  it('closes the drawer when an item is clicked', () => {
    const onClose = vi.fn();
    render(
      <SideNav items={items} activeHref="/dashboard" open onClose={onClose} />,
    );
    screen.getAllByText('Settings')[0].click();
    expect(onClose).toHaveBeenCalled();
  });
});
