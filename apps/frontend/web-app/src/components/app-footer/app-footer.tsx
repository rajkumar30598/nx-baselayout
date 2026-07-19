import { AppFooter as UIAppFooter } from '@org/ui';
import { APP_NAME } from '@org/types/constants';

/**
 * Authenticated app-shell footer — thin app wrapper around the reusable
 * `@org/ui` `AppFooter`, filling in this app's copyright and version.
 */
export function AppFooter() {
  return (
    <UIAppFooter right="v0.0.1">
      © 2026 {APP_NAME}. All rights reserved.
    </UIAppFooter>
  );
}
