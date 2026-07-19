import { cn } from './cn.js';

describe('cn', () => {
  it('merges class names', () => {
    expect(cn('px-2', 'py-1')).toBe('px-2 py-1');
  });

  it('dedupes conflicting tailwind utilities (last wins)', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
  });

  it('supports conditional classes', () => {
    const hidden = false;
    expect(cn('base', hidden && 'hidden', 'block')).toBe('base block');
  });
});
