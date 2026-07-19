import {
  STORAGE_KEYS,
  THEME_ATTRIBUTE as THEME_ATTR,
} from '@org/types/constants';
import { DEFAULT_THEME, THEME_NAMES, type ThemeName } from '../themes/index.js';

export const THEME_STORAGE_KEY = STORAGE_KEYS.theme;
export const THEME_ATTRIBUTE = THEME_ATTR;

function isThemeName(value: string | null): value is ThemeName {
  return value != null && (THEME_NAMES as string[]).includes(value);
}

/**
 * Framework-agnostic theme application. Sets `data-theme` on the document root.
 * React consumers should use the app-level `ThemeProvider` which wraps this.
 */
export function applyTheme(
  theme: ThemeName,
  root: HTMLElement | undefined = typeof document !== 'undefined'
    ? document.documentElement
    : undefined,
): void {
  root?.setAttribute(THEME_ATTRIBUTE, theme);
}

/** Read the persisted theme, falling back to the default. SSR-safe. */
export function getStoredTheme(): ThemeName {
  if (typeof localStorage === 'undefined') return DEFAULT_THEME;
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return isThemeName(stored) ? stored : DEFAULT_THEME;
}

/** Persist and apply a theme in one call. */
export function setTheme(theme: ThemeName): void {
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }
  applyTheme(theme);
}

/**
 * Inline script (string) to run before paint to prevent theme flash (FOUC).
 * Inject via a Next.js `<Script strategy="beforeInteractive">` or raw
 * `<script dangerouslySetInnerHTML>` in the document head.
 */
export function themeNoFlashScript(): string {
  return `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');var v=${JSON.stringify(
    THEME_NAMES,
  )};document.documentElement.setAttribute('${THEME_ATTRIBUTE}', v.indexOf(t)>-1?t:'${DEFAULT_THEME}');}catch(e){document.documentElement.setAttribute('${THEME_ATTRIBUTE}','${DEFAULT_THEME}');}})();`;
}
