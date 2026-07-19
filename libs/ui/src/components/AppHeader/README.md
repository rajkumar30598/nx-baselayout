# AppHeader

Presentation-only top bar for an app shell: hamburger (mobile) + brand on the
left, actions on the right. Prop-driven and reusable across apps — routing, auth
and theme controls are passed in, not owned.

## Usage

```tsx
'use client';
import Link from 'next/link';
import { AppHeader, Button } from '@org/ui';

<AppHeader
  onMenuClick={toggleSidebar}
  brand={<Link href="/dashboard">Acme</Link>}
>
  <ThemeSwitcher />
  <Button variant="ghost" size="sm" onClick={logout}>
    Logout
  </Button>
</AppHeader>;
```

## Props

| Prop          | Type         | Default | Description                                       |
| ------------- | ------------ | ------- | ------------------------------------------------- |
| `brand`       | `ReactNode`  | —       | Left-side brand/logo (e.g. a router-linked name). |
| `onMenuClick` | `() => void` | —       | When set, shows a mobile hamburger that calls it. |
| `children`    | `ReactNode`  | —       | Right-side actions (theme, user, logout, …).      |
| `className`   | `string`     | —       | Extra classes for the `<header>`.                 |

## Theming

Uses `--background` (translucent), `--border`, and `--text-secondary` from
`@org/ui/theme`. No hardcoded values.
