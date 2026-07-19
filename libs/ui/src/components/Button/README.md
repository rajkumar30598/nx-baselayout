# Button

Primary interactive control. Presentation-only (props in, events out) and
consumes semantic design tokens exclusively — no hardcoded colors or spacing.

## Import

```tsx
import { Button } from '@org/ui';
```

## Usage

```tsx
<Button variant="primary" size="md" onClick={handleSave}>
  Save
</Button>
```

## Props

| Prop       | Type                                                                    | Default   | Description                               |
| ---------- | ----------------------------------------------------------------------- | --------- | ----------------------------------------- |
| `variant`  | `primary \| secondary \| outline \| ghost \| danger \| success \| link` | `primary` | Visual style.                             |
| `size`     | `sm \| md \| lg \| icon`                                                | `md`      | Control size.                             |
| `loading`  | `boolean`                                                               | `false`   | Shows a spinner and disables the button.  |
| `asChild`  | `boolean`                                                               | `false`   | Render as the child element (Radix Slot). |
| `disabled` | `boolean`                                                               | `false`   | Native disabled state.                    |

All other native `<button>` attributes are forwarded.

## Accessibility

- Uses a native `<button>` (or the element you pass via `asChild`).
- `aria-busy` is set while `loading`.
- Visible focus ring via `focus-visible:ring-ring`.

## Theming

Restyle globally by changing the `--primary`, `--danger`, … tokens in
`@org/ui/theme`. The component never needs to change.
