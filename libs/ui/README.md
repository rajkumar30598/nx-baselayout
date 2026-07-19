# @org/ui — design-system package

The single design-system package: the reusable component library **plus** the
token / theme / icon foundation, each exposed on its own subpath so consumers
pull only what they need.

| Subpath                 | Source (`src/`)            | Contents                                                        | Boundary                |
| ----------------------- | -------------------------- | --------------------------------------------------------------- | ----------------------- |
| `@org/ui`               | `components/*`, `utils/cn` | React components + `cn`                                         | client (`"use client"`) |
| `@org/ui/icons`         | `icons/`                   | Lucide re-export (single icon source)                           | client                  |
| `@org/ui/theme`         | `theme/`                   | theme registry, no-flash script, CSS generator, semantic tokens | **server-safe**         |
| `@org/ui/design-tokens` | `design-tokens/`           | raw primitive token values                                      | **server-safe**         |
| `@org/ui/styles/*`      | `theme/styles/*`           | Tailwind entry + generated CSS variables                        | CSS                     |

Import icons/tokens/theme from these subpaths — **never** `lucide-react`
directly, and never hardcode a hex/px/rem in a component.

## Where to add things

- **Component** → `src/components/<Name>/` (7-file layout — see `components/Button`),
  re-export from `src/index.ts`.
- **App chrome** (header / footer / side-nav) → also a component here, but
  **prop-driven**: keep routing/auth/context out and inject them (`LinkComponent`,
  `activeHref`, `onMenuClick`/`onClose`, `children` slots). See `AppHeader`,
  `AppFooter`, `SideNav`; apps consume them via thin wrappers.
- **Primitive token** → `src/design-tokens/primitives/<group>/`, re-export up to
  `src/design-tokens/index.ts`.
- **Semantic token** → `src/theme/semantic-tokens/`, then map it in
  `src/theme/styles/theme.css` (`@theme inline`).
- **Theme** → add an entry to `src/theme/themes/themes.ts`, then regenerate CSS.

## Build

```bash
nx build @org/ui          # multi-entry vite build → dist/{index,icons,theme,design-tokens}.js
pnpm tokens:build         # nx run @org/ui:build-css → rewrites theme/styles/themes.generated.css
nx test @org/ui           # Vitest
pnpm storybook            # component docs
```

**Before adding a new subpath**, read the bundling rules in the root `CLAUDE.md`
(`@org/ui` section): each subpath is a separate vite entry, and the `"use client"`
banner is stamped on every chunk **except** the server-safe `theme` /
`design-tokens` entries. A new server-safe runtime subpath must be added as an
entry, as a `./<name>` export, **and** to the banner exemption — otherwise
Next.js server prerender breaks.
