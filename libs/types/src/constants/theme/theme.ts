/**
 * Theme-related constant values. `@org/ui/theme` derives its runtime registry
 * from actual theme definitions; these are the declared names/defaults that
 * apps (e.g. an app's `config/`) reference without importing the theme lib.
 * Keep `SUPPORTED_THEMES` in sync when adding a theme.
 */
export const THEME_ATTRIBUTE = 'data-theme';
export const DEFAULT_THEME_NAME = 'light';
export const SUPPORTED_THEMES = [
  'light',
  'dark',
  'corporate',
  'ocean',
] as const;
