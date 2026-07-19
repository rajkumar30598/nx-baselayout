import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input.js';

describe('Input', () => {
  it('accepts typed input', async () => {
    render(<Input placeholder="name" />);
    const el = screen.getByPlaceholderText('name') as HTMLInputElement;
    await userEvent.type(el, 'Ada');
    expect(el.value).toBe('Ada');
  });

  it('sets aria-invalid and danger styling when invalid', () => {
    render(<Input invalid placeholder="email" />);
    const el = screen.getByPlaceholderText('email');
    expect(el.getAttribute('aria-invalid')).toBe('true');
    expect(el.className).toContain('border-danger');
  });

  it('respects disabled', async () => {
    render(<Input disabled placeholder="x" />);
    const el = screen.getByPlaceholderText('x') as HTMLInputElement;
    expect(el.disabled).toBe(true);
  });
});
