import { tokens } from './tokens.js';

describe('tokens', () => {
  it('exposes all primitive token groups', () => {
    expect(Object.keys(tokens)).toEqual(
      expect.arrayContaining([
        'colors',
        'spacing',
        'typography',
        'radius',
        'shadow',
        'motion',
        'opacity',
        'breakpoints',
        'zIndex',
      ]),
    );
  });

  it('exposes raw color values', () => {
    expect(tokens.colors.blue[600]).toBe('#2563eb');
  });
});
