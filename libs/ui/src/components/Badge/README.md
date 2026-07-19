# Badge

Compact label for status and metadata. Presentation-only; semantic tokens only.

## Import

```tsx
import { Badge } from '@org/ui';
```

## Usage

```tsx
<Badge variant="success">Active</Badge>
```

## Props

| Prop      | Type                                                            | Default   | Description                     |
| --------- | --------------------------------------------------------------- | --------- | ------------------------------- |
| `variant` | `default \| primary \| success \| warning \| danger \| outline` | `default` | Visual style.                   |
| `size`    | `sm \| md`                                                      | `sm`      | Badge size.                     |
| `asChild` | `boolean`                                                       | `false`   | Render as child element (Slot). |

## Theming

Colors come from `--secondary`, `--primary`, `--success`, `--warning`,
`--danger` tokens in `@org/ui/theme`.
