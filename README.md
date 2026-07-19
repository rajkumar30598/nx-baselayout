# Nx Fullstack — Enterprise Base Architecture

A reusable, enterprise-grade Nx workspace: **Next.js** (frontend) + **NestJS**
(backend) + a **shared, themeable design system** with **zero hardcoded design
values**. Storybook documents the UI library; every component consumes semantic
design tokens only.

## Tech stack

| Area        | Choices                                                                                                           |
| ----------- | ----------------------------------------------------------------------------------------------------------------- |
| Apps        | Next.js 16 (App Router), NestJS 11                                                                                |
| UI          | Tailwind CSS v4, shadcn-style components, Radix UI, CVA, clsx, tailwind-merge, tailwindcss-animate, Lucide        |
| Tooling     | Nx 23, TypeScript, ESLint (flat config + module boundaries), Prettier, Husky, lint-staged, Commitlint, Changesets |
| Testing     | Vitest + React Testing Library, Playwright (e2e), Storybook                                                       |
| Pkg manager | pnpm (workspaces)                                                                                                 |

## Structure

```
apps/
├── frontend/web-app/     # Next.js app — owns business logic, layouts, composition
└── backend/core-api/     # NestJS API

e2e/
├── frontend/web-app-e2e/ # Playwright e2e for the web app
└── backend/core-api-e2e/ # e2e for the API

libs/
├── ui/      # @org/ui — the design system, one package with subpaths:
│            #   @org/ui                → presentation-only components + `cn`
│            #   @org/ui/icons          → Lucide re-export (single icon source)
│            #   @org/ui/theme          → semantic tokens, themes, no-flash script, CSS generator
│            #   @org/ui/design-tokens  → primitive tokens (raw values)
│            #   @org/ui/styles/*       → Tailwind entry + generated CSS variables
│            #   (Storybook lives here)
└── types/   # @org/types — one package with subpaths:
             #   @org/types/common          → shared types (FE & BE; bare @org/types is an alias)
             #   @org/types/frontend | /backend → frontend- / backend-only types
             #   @org/types/constants       → shared runtime constants
```

Two shared packages, everything exposed via subpaths. Runtime config is
**app-local** (each app's `src/config/`), not a shared lib.

### Architecture rules (enforced by `@nx/enforce-module-boundaries`)

- **Apps** compose everything (`type:app` → ui / util).
- **UI** (`type:ui`, `@org/ui`) is the design system: presentation components plus
  the token/theme/icon foundation (each on its own subpath). Components are props
  in, events out — no API calls, routing, auth, or business logic. UI may depend
  only on `type:util` (`@org/types`).
- **Utilities** (`type:util`, `@org/types`) are leaves — types + constants only.
- No library may import an application.

## Design system

**Primitive tokens** (`@org/ui/design-tokens`) hold every raw value — colors,
spacing, typography, radius, shadow, motion, opacity, breakpoints, z-index.

**Semantic tokens** (`@org/ui/theme`) map primitives onto meaning — `primary`,
`background`, `surface`, `border`, `success`, `danger`, `text-primary`, … These
are the **only** tokens components consume.

```
design-tokens → theme → CSS variables → Tailwind → UI components → app
```

Themes ship as CSS-variable blocks generated from the TypeScript definitions:

```bash
pnpm tokens:build   # regenerates libs/ui/src/theme/styles/themes.generated.css
```

Tailwind maps each variable to a utility via `@theme inline` in
`libs/ui/src/theme/styles/theme.css`, so `bg-primary`, `text-muted-foreground`,
`rounded-lg` etc. always follow the active theme.

`@org/ui` ships each concern on its own subpath (`@org/ui`, `/icons`, `/theme`,
`/design-tokens`, `/styles/*`) as separate build entries. The `theme` and
`design-tokens` entries are **server-safe** (no `"use client"` banner) because
the app's `layout.tsx` and the `tokens:build` script run them at server/build
time; components and icons are client entries. See `CLAUDE.md` before adding a
new `@org/ui` subpath.

## Theming

Built-in themes: **light**, **dark**, **corporate**, **ocean** (add brand themes
in `libs/ui/src/theme/themes/themes.ts` — nothing downstream changes).

Switching a theme only toggles `data-theme` on `<html>`; no component ever
changes. The web app wraps this in a `ThemeProvider` (composition lives in the
app) and injects a no-flash script in `layout.tsx`.

## API & data flow

The backend is the **NestJS `@org/core-api` app** (there is no Next.js API
route). Shared request/response contracts live in `@org/types`, so the API and
the web client can never drift.

```
@org/types (contracts)
   ├── apps/backend/core-api   implements + validates them (DTOs, ValidationPipe)
   └── apps/frontend/web-app   consumes them through a typed services layer
```

**API** (`apps/backend/core-api`, mounted under `/api`, default port `3333`):

| Method | Route         | Description |
| ------ | ------------- | ----------- |
| GET    | `/api/health` | Liveness    |

Add new resources as NestJS modules under `apps/backend/core-api/src/app/`.

**Web services layer** (`apps/frontend/web-app/src`):

```
http/http-client.ts   # typed axios wrapper: base URL, JSON, HttpError, interceptors
services/
├── health/
│   ├── health.service.ts   # HttpHealthService implements @org/types/frontend HealthService
│   └── index.ts
└── index.ts                # registry → `services.health`
```

Consumers depend on the **interface** (from `@org/types/frontend`), not the
implementation:

```ts
import { services } from '@/services';
const status = await services.health.check();
```

The API base URL comes from `getApiBaseUrl()` in the web app's own
`src/config/` (`NEXT_PUBLIC_API_URL`, default `http://localhost:3333/api`).
Runtime config is app-local — each app owns its `src/config/` rather than a
shared lib. Run both apps with `pnpm dev:api` and `pnpm dev`.

## Common commands

```bash
pnpm dev                 # run the Next.js app
pnpm dev:api             # run the NestJS API
pnpm storybook           # UI library Storybook
pnpm build               # build everything
pnpm test                # unit tests (Vitest)
pnpm lint                # ESLint (incl. module boundaries)
pnpm typecheck           # tsc project references
pnpm e2e                 # Playwright
pnpm affected            # lint+typecheck+test+build on affected projects
pnpm changeset           # record a version bump for the libs
```

Prefer running through Nx (`pnpm nx <target> <project>`) to benefit from caching
and the task graph.

## Component standard

Every UI component follows a 7-file layout (see `libs/ui/src/components/Button`):

```
Button/
├── Button.tsx          # component (forwardRef, props in / events out)
├── Button.types.ts     # public props
├── Button.styles.ts    # CVA variants (semantic tokens only)
├── Button.stories.tsx  # Storybook: variants, sizes, states, a11y, playground
├── Button.test.tsx     # Vitest + RTL
├── README.md           # usage + props + theming notes
└── index.ts            # barrel
```

Reference components included: **Button, Input, Badge, Card**, plus reusable app
chrome — **AppHeader, AppFooter, SideNav** (prop-driven so any app can reuse
them; routing/auth/theme are injected via props). Replicate the pattern for the
rest of the catalog.

## Git hooks

- **pre-commit** → `lint-staged` (Prettier + ESLint `--fix` on staged files)
- **commit-msg** → Commitlint (Conventional Commits with workspace scopes)
