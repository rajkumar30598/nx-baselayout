import { cn } from '../../utils/cn/index.js';
import { appFooterStyles as s } from './AppFooter.styles.js';
import type { AppFooterProps } from './AppFooter.types.js';

/**
 * AppFooter — presentational footer for an app shell, with left (`children`)
 * and right slots. Prop-driven and reusable across apps; no app data inside.
 */
export function AppFooter({ children, right, className }: AppFooterProps) {
  return (
    <footer className={cn(s.footer, className)}>
      <div className={s.inner}>
        <div>{children}</div>
        {right ? <div>{right}</div> : null}
      </div>
    </footer>
  );
}
