import * as icons from './index.js';

describe('@org/ui/icons', () => {
  it('re-exports lucide icons', () => {
    expect(typeof icons.ArrowRight).toBeDefined();
    expect(icons.Check).toBeTruthy();
  });
});
