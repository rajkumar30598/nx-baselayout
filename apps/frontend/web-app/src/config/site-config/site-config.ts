/**
 * App-wide site configuration. Constant values come from `@org/types/constants`; this
 * composes them into runtime config consumed by the app.
 */
import {
  APP_NAME,
  DEFAULT_THEME_NAME,
  SUPPORTED_THEMES,
} from '@org/types/constants';
import type { SiteConfig } from '@org/types/common';

export const siteConfig: SiteConfig = {
  name: APP_NAME,
  defaultTheme: DEFAULT_THEME_NAME,
  supportedThemes: SUPPORTED_THEMES,
};
