import { APP_NAME } from '@org/types/constants';

/**
 * App-wide footer for the authenticated shell. Presentational app chrome —
 * lives in the app, not `@org/ui`.
 */
export function AppFooter() {
  return (
    <footer className="border-t border-border px-6 py-4">
      <div className="flex flex-col items-center justify-between gap-2 text-xs text-text-secondary sm:flex-row">
        <p>© 2026 {APP_NAME}. All rights reserved.</p>
        <span>v0.0.1</span>
      </div>
    </footer>
  );
}
