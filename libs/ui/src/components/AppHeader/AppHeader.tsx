import { Button } from '../Button/index.js';
import { Menu } from '../../icons/index.js';
import { cn } from '../../utils/cn/index.js';
import { appHeaderStyles as s } from './AppHeader.styles.js';
import type { AppHeaderProps } from './AppHeader.types.js';

/**
 * AppHeader — presentational top bar for an app shell. Hamburger (mobile) +
 * brand on the left; actions on the right. Prop-driven and reusable: pass your
 * router-linked brand, the menu toggle, and action controls as children. No
 * routing or auth inside.
 */
export function AppHeader({
  brand,
  onMenuClick,
  children,
  className,
}: AppHeaderProps) {
  return (
    <header className={cn(s.header, className)}>
      <div className={s.inner}>
        <div className={s.left}>
          {onMenuClick ? (
            <Button
              variant="ghost"
              size="icon"
              className="sm:hidden"
              onClick={onMenuClick}
              aria-label="Toggle navigation"
            >
              <Menu className="size-5" />
            </Button>
          ) : null}
          {brand}
        </div>
        <div className={s.right}>{children}</div>
      </div>
    </header>
  );
}
