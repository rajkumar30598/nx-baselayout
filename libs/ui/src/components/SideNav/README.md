# SideNav

Presentation-only side navigation for an app shell: a fixed column on desktop
and a slide-in drawer on mobile. Prop-driven and reusable across apps — routing
and drawer state are injected, not owned.

## Usage

```tsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SideNav } from '@org/ui';

<SideNav
  items={sidenavItems} // SideNavItem[] = { href, label, icon }
  activeHref={usePathname()}
  open={open}
  onClose={() => setOpen(false)}
  LinkComponent={Link} // inject the framework link; defaults to <a>
/>;
```

## Props

| Prop            | Type            | Default | Description                                   |
| --------------- | --------------- | ------- | --------------------------------------------- |
| `items`         | `SideNavItem[]` | —       | `{ href, label, icon }` entries.              |
| `activeHref`    | `string`        | —       | Active path; highlights the matching item.    |
| `open`          | `boolean`       | —       | Mobile drawer open state.                     |
| `onClose`       | `() => void`    | —       | Close the drawer (backdrop click / item tap). |
| `LinkComponent` | `ElementType`   | `'a'`   | Framework link for client-side navigation.    |
| `className`     | `string`        | —       | Extra classes for the desktop column.         |

## Theming

Active items use `--primary` / `--primary-foreground`; inactive use
`--text-secondary` with a `--muted` hover — all from `@org/ui/theme`.
