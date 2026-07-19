# AppFooter

Presentation-only footer for an app shell, with left (`children`) and right
slots. Prop-driven and reusable across apps.

## Usage

```tsx
import { AppFooter } from '@org/ui';

<AppFooter right="v0.0.1">© 2026 Acme Inc. All rights reserved.</AppFooter>;
```

## Props

| Prop        | Type        | Default | Description                              |
| ----------- | ----------- | ------- | ---------------------------------------- |
| `children`  | `ReactNode` | —       | Left-side content (e.g. copyright line). |
| `right`     | `ReactNode` | —       | Right-side content (e.g. version).       |
| `className` | `string`    | —       | Extra classes for the `<footer>`.        |

## Theming

Uses `--border` and `--text-secondary` from `@org/ui/theme`.
