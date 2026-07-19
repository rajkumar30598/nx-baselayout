# Card

Surface container with composable sections. Presentation-only; semantic tokens.

## Import

```tsx
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@org/ui';
```

## Usage

```tsx
<Card variant="elevated">
  <CardHeader>
    <CardTitle>Billing</CardTitle>
    <CardDescription>Manage your subscription.</CardDescription>
  </CardHeader>
  <CardContent>…</CardContent>
  <CardFooter>
    <Button>Save</Button>
  </CardFooter>
</Card>
```

## Props (`Card`)

| Prop      | Type                           | Default   | Description        |
| --------- | ------------------------------ | --------- | ------------------ |
| `variant` | `elevated \| outline \| ghost` | `outline` | Surface treatment. |
| `padding` | `none \| sm \| md \| lg`       | `none`    | Container padding. |

Sub-components (`CardHeader`, `CardTitle`, `CardDescription`, `CardContent`,
`CardFooter`) accept native `div`/`h3`/`p` attributes.

## Theming

Uses `--surface`, `--surface-foreground`, `--border`, `--muted-foreground`.
