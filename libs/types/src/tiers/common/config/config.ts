/** Runtime configuration contracts, implemented by each app's `config/`. */

/** Site-wide configuration (name, theming). */
export interface SiteConfig {
  name: string;
  defaultTheme: string;
  supportedThemes: readonly string[];
}
