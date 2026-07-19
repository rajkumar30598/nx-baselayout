/**
 * Semantic design tokens.
 *
 * These are the *only* tokens UI components are allowed to consume. Each maps
 * (per theme) to a primitive value from `@org/ui/design-tokens`. Renaming or
 * re-theming happens here — components never change.
 *
 * Every key becomes a CSS custom property `--<key>` at runtime, and a Tailwind
 * color/util token via the `@theme inline` mapping in `styles/theme.css`.
 */
export const SEMANTIC_TOKEN_KEYS = [
  'background',
  'foreground',
  'surface',
  'surface-foreground',
  'primary',
  'primary-foreground',
  'secondary',
  'secondary-foreground',
  'muted',
  'muted-foreground',
  'accent',
  'accent-foreground',
  'border',
  'input',
  'ring',
  'success',
  'success-foreground',
  'warning',
  'warning-foreground',
  'danger',
  'danger-foreground',
  'text-primary',
  'text-secondary',
] as const;

export type SemanticTokenKey = (typeof SEMANTIC_TOKEN_KEYS)[number];

/** A theme is a complete mapping of every semantic token to a resolved value. */
export type SemanticTokens = Record<SemanticTokenKey, string>;
