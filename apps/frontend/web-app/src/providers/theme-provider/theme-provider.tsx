'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_THEME,
  THEME_NAMES,
  getStoredTheme,
  setTheme as persistTheme,
  type ThemeName,
} from '@org/ui/theme';

const ThemeContext = createContext<
  | {
      theme: ThemeName;
      themes: ThemeName[];
      setTheme: (theme: ThemeName) => void;
    }
  | undefined
>(undefined);

/**
 * App-level theme provider. Layout/composition concerns live in the app
 * (per the architecture) while the token → CSS-variable machinery lives in
 * `@org/ui/theme`. Switching themes only toggles `data-theme` — no component
 * ever changes.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>(DEFAULT_THEME);

  // Sync with the value the no-flash script already applied.
  useEffect(() => {
    setThemeState(getStoredTheme());
  }, []);

  const setTheme = useCallback((next: ThemeName) => {
    persistTheme(next);
    setThemeState(next);
  }, []);

  const value = useMemo(
    () => ({ theme, themes: THEME_NAMES, setTheme }),
    [theme, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within <ThemeProvider>');
  return ctx;
}
