import { APP_NAME } from './app.js';

describe('app constants', () => {
  it('exposes app name', () => {
    expect(APP_NAME).toBe('Nx Fullstack');
  });
});
