import { themes, THEME_NAMES, DEFAULT_THEME } from './themes.js';
import { SEMANTIC_TOKEN_KEYS } from '../semantic-tokens/index.js';
import { generateThemesCss } from '../generate-css/index.js';

describe('themes', () => {
  it('registers all four themes', () => {
    expect(THEME_NAMES).toEqual(['light', 'dark', 'corporate', 'ocean']);
  });

  it('every theme defines every semantic token', () => {
    for (const name of THEME_NAMES) {
      for (const key of SEMANTIC_TOKEN_KEYS) {
        expect(themes[name][key], `${name}.${key}`).toBeDefined();
      }
    }
  });

  it('default theme exists', () => {
    expect(themes[DEFAULT_THEME]).toBeDefined();
  });
});

describe('generateThemesCss', () => {
  const css = generateThemesCss();

  it('emits :root defaults and every theme selector', () => {
    expect(css).toContain(':root {');
    for (const name of THEME_NAMES) {
      expect(css).toContain(`[data-theme="${name}"]`);
    }
  });

  it('emits semantic variables', () => {
    expect(css).toContain('--primary:');
    expect(css).toContain('--background:');
  });
});
