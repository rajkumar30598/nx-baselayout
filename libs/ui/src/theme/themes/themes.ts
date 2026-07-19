import { colors, radius } from '../../design-tokens/index.js';
import { DEFAULT_THEME_NAME } from '@org/types/constants';
import type { SemanticTokens } from '../semantic-tokens/index.js';

/**
 * Theme definitions: each maps semantic tokens onto primitive values.
 *
 * To add a brand theme, add an entry here — nothing downstream changes.
 * `text-primary` / `text-secondary` are intentional aliases of
 * `foreground` / `muted-foreground` to satisfy the plan's naming.
 */

const light: SemanticTokens = {
  background: colors.white,
  foreground: colors.slate[900],
  surface: colors.slate[50],
  'surface-foreground': colors.slate[900],
  primary: colors.blue[600],
  'primary-foreground': colors.white,
  secondary: colors.slate[100],
  'secondary-foreground': colors.slate[900],
  muted: colors.slate[100],
  'muted-foreground': colors.slate[500],
  accent: colors.slate[100],
  'accent-foreground': colors.slate[900],
  border: colors.slate[200],
  input: colors.slate[200],
  ring: colors.blue[600],
  success: colors.green[600],
  'success-foreground': colors.white,
  warning: colors.amber[500],
  'warning-foreground': colors.slate[950],
  danger: colors.red[600],
  'danger-foreground': colors.white,
  'text-primary': colors.slate[900],
  'text-secondary': colors.slate[500],
};

const dark: SemanticTokens = {
  background: colors.slate[950],
  foreground: colors.slate[50],
  surface: colors.slate[900],
  'surface-foreground': colors.slate[50],
  primary: colors.blue[500],
  'primary-foreground': colors.slate[950],
  secondary: colors.slate[800],
  'secondary-foreground': colors.slate[50],
  muted: colors.slate[800],
  'muted-foreground': colors.slate[400],
  accent: colors.slate[800],
  'accent-foreground': colors.slate[50],
  border: colors.slate[800],
  input: colors.slate[800],
  ring: colors.blue[500],
  success: colors.green[500],
  'success-foreground': colors.slate[950],
  warning: colors.amber[400],
  'warning-foreground': colors.slate[950],
  danger: colors.red[500],
  'danger-foreground': colors.slate[950],
  'text-primary': colors.slate[50],
  'text-secondary': colors.slate[400],
};

const corporate: SemanticTokens = {
  background: colors.white,
  foreground: colors.gray[900],
  surface: colors.gray[50],
  'surface-foreground': colors.gray[900],
  primary: colors.indigo[700],
  'primary-foreground': colors.white,
  secondary: colors.gray[100],
  'secondary-foreground': colors.gray[900],
  muted: colors.gray[100],
  'muted-foreground': colors.gray[500],
  accent: colors.indigo[50],
  'accent-foreground': colors.indigo[700],
  border: colors.gray[200],
  input: colors.gray[300],
  ring: colors.indigo[700],
  success: colors.green[700],
  'success-foreground': colors.white,
  warning: colors.amber[600],
  'warning-foreground': colors.white,
  danger: colors.red[700],
  'danger-foreground': colors.white,
  'text-primary': colors.gray[900],
  'text-secondary': colors.gray[500],
};

const ocean: SemanticTokens = {
  background: colors.slate[950],
  foreground: colors.cyan[50],
  surface: colors.slate[900],
  'surface-foreground': colors.cyan[50],
  primary: colors.teal[400],
  'primary-foreground': colors.slate[950],
  secondary: colors.slate[800],
  'secondary-foreground': colors.cyan[50],
  muted: colors.slate[800],
  'muted-foreground': colors.cyan[200],
  accent: colors.cyan[900],
  'accent-foreground': colors.cyan[100],
  border: colors.slate[700],
  input: colors.slate[700],
  ring: colors.teal[400],
  success: colors.teal[400],
  'success-foreground': colors.slate[950],
  warning: colors.amber[400],
  'warning-foreground': colors.slate[950],
  danger: colors.red[400],
  'danger-foreground': colors.slate[950],
  'text-primary': colors.cyan[50],
  'text-secondary': colors.cyan[200],
};

export const themes = { light, dark, corporate, ocean } as const;

export type ThemeName = keyof typeof themes;

export const THEME_NAMES = Object.keys(themes) as ThemeName[];

export const DEFAULT_THEME = DEFAULT_THEME_NAME as ThemeName;

/** Themes that render on a dark canvas (useful for `color-scheme` hints). */
export const DARK_THEMES: ThemeName[] = ['dark', 'ocean'];

/** Shared non-color tokens surfaced as CSS variables. */
export const globalTokens = {
  radius: radius.md,
} as const;
