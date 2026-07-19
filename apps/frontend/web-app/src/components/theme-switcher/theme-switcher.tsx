'use client';

import { useEffect, useRef, useState } from 'react';
import { Button, cn } from '@org/ui';
import { Palette, Check, ChevronDown } from '@org/ui/icons';
import { useTheme } from '@/providers/theme-provider';

const LABELS: Record<string, string> = {
  light: 'Light',
  dark: 'Dark',
  corporate: 'Corporate',
  ocean: 'Ocean',
};

/** App-level theme control — a dropdown that picks from the available themes. */
export function ThemeSwitcher() {
  const { theme, themes, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <Palette className="size-4" />
        <span className="hidden sm:inline">{LABELS[theme] ?? theme}</span>
        <ChevronDown
          className={cn('size-4 transition-transform', open && 'rotate-180')}
        />
      </Button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-40 overflow-hidden rounded-md border border-border bg-background p-1 shadow-lg"
        >
          {themes.map((name) => {
            const active = name === theme;
            return (
              <button
                key={name}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setTheme(name);
                  setOpen(false);
                }}
                className={cn(
                  'flex w-full items-center justify-between gap-2 rounded-sm px-2 py-1.5 text-sm transition-colors hover:bg-muted',
                  active
                    ? 'font-medium text-foreground'
                    : 'text-text-secondary',
                )}
              >
                {LABELS[name] ?? name}
                {active ? <Check className="size-4 text-primary" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
