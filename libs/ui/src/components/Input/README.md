# Input

Single-line text field. Presentation-only — the app owns value/state.
Semantic tokens only.

## Import

```tsx
import { Input } from '@org/ui';
```

## Usage

```tsx
<Input
  type="email"
  placeholder="you@example.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  invalid={!!error}
/>
```

## Props

| Prop        | Type                | Default   | Description                                |
| ----------- | ------------------- | --------- | ------------------------------------------ |
| `inputSize` | `sm \| md \| lg`    | `md`      | Field height/padding.                      |
| `variant`   | `default \| danger` | `default` | Base style (auto-`danger` when `invalid`). |
| `invalid`   | `boolean`           | `false`   | Sets `aria-invalid` + danger border/ring.  |

All native `<input>` attributes are forwarded.

## Accessibility

Pair with a `<label htmlFor>` in the app layer. `aria-invalid` is set when
`invalid` so screen readers announce the error state.
