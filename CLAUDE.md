<!-- nx configuration start-->
<!-- Leave the start & end comments to automatically receive updates. -->

# General Guidelines for working with Nx

- For navigating/exploring the workspace, invoke the `nx-workspace` skill first - it has patterns for querying projects, targets, and dependencies
- When running tasks (for example build, lint, test, e2e, etc.), always prefer running the task through `nx` (i.e. `nx run`, `nx run-many`, `nx affected`) instead of using the underlying tooling directly
- Prefix nx commands with the workspace's package manager (e.g., `pnpm nx build`, `npm exec nx test`) - avoids using globally installed CLI
- You have access to the Nx MCP server and its tools, use them to help the user
- For Nx plugin best practices, check `node_modules/@nx/<plugin>/PLUGIN.md`. Not all plugins have this file - proceed without it if unavailable.
- NEVER guess CLI flags - always check nx_docs or `--help` first when unsure

## Scaffolding & Generators

- For scaffolding tasks (creating apps, libs, project structure, setup), ALWAYS invoke the `nx-generate` skill FIRST before exploring or calling MCP tools

## When to use nx_docs

- USE for: advanced config options, unfamiliar flags, migration guides, plugin configuration, edge cases
- DON'T USE for: basic generator syntax (`nx g @nx/react:app`), standard commands, things you already know
- The `nx-generate` skill handles generator discovery internally - don't call nx_docs just to look up generator syntax

<!-- nx configuration end-->

# Workspace conventions

## Interfaces & shared types live in `@org/types`

**All interfaces and shared types belong in the `libs/types` project — never
scatter interface definitions inside `apps/*` or other libs.** Organized by
consumer:

```
libs/types/src/
├── tiers/                # the type contracts, grouped by consumer
│   ├── common/           #   types used by BOTH frontend and backend
│   ├── frontend/         #   frontend-only types (service contracts, view models, HTTP opts)
│   └── backend/          #   backend-only types (service/repository contracts)
└── constants/            # shared RUNTIME constants (separate — values, not types)
```

Import via subpath exports — each tier has its own explicit subpath:
`@org/types/common` (FE **and** BE), `@org/types/frontend` (frontend),
`@org/types/backend` (backend). The bare `@org/types` re-exports `common` as a
convenience alias, but prefer the explicit `@org/types/common`.

> **Note:** the `@org/types` package also hosts the shared **runtime constants**
> under a separate `@org/types/constants` subpath (`src/constants/`). The type
> entries (`.`, `/common`, `/frontend`, `/backend`) stay pure/erased type-only; only `/constants`
> carries runtime values. Add shared literals there — see the Constants row in
> the library table below.

### Where to add a new type (future work)

- **Shared by both apps** (domain model, API request/response) → `tiers/common/`,
  re-export from `tiers/common/index.ts`, import from `@org/types/common`.
- **Frontend-only** (service interface, view model) → `tiers/frontend/`, re-export
  from `tiers/frontend/index.ts`, import from `@org/types/frontend`.
- **Backend-only** (service/repository contract) → `tiers/backend/`, re-export from
  `tiers/backend/index.ts`, import from `@org/types/backend`.
- Implementations stay in their app/lib and **implement** the interface (e.g.
  web `HttpUsersService implements UsersService`, API `UsersService implements
CrudService`).
- `common` must not import `frontend`/`backend`; `frontend`/`backend` may import `common`, not each other.

## Library responsibilities — put code in its home lib

Every cross-cutting concern has a home — a dedicated **subpath** of one of the
two shared packages (`@org/ui` for the design system, `@org/types` for
types+constants). **Never hardcode, redefine, or scatter these in apps — import
from the owning subpath** (and add new ones there).

| Concern                                                                                       | Lib                             | Import from                                     |
| --------------------------------------------------------------------------------------------- | ------------------------------- | ----------------------------------------------- |
| Constants (keys, defaults, limits, names, any magic value)                                    | `libs/types` (`src/constants`)  | `@org/types/constants`                          |
| Design primitives (color/spacing/radius/shadow/typography/motion/opacity/breakpoints/z-index) | `libs/ui` (`src/design-tokens`) | `@org/ui/design-tokens`                         |
| Semantic tokens + themes                                                                      | `libs/ui` (`src/theme`)         | `@org/ui/theme`, `@org/ui/styles/theme.css`     |
| Icons                                                                                         | `libs/ui` (`src/icons`)         | `@org/ui/icons` (never `lucide-react` directly) |
| Reusable UI components                                                                        | `libs/ui`                       | `@org/ui`                                       |
| Types & interfaces                                                                            | `libs/types`                    | `@org/types/common` (+ `/frontend`, `/backend`) |

- **Runtime config is app-local**, not a shared lib. Each app owns its `config/`
  (frontend: `src/config/`; backend: `src/config/`), composed from `@org/types/constants`
  and implementing the `@org/types` config contracts (`SiteConfig`, `ServerEnv`).
  Env access (`getApiBaseUrl`, `getServerEnv`) lives there — it can't be shared
  because it reads app-specific env and can differ per app.
- No magic strings/numbers in apps/libs → add to `@org/types/constants`.
- No hardcoded colors/px/rem in components → use semantic Tailwind tokens from `@org/ui/theme`.
- Dependency direction (ESLint-enforced by tags): app → ui/util; ui → util;
  util → util. A lib never imports an app. Only two shared packages remain —
  `@org/ui` (`type:ui`) and `@org/types` (`type:util`); the old `type:tokens`
  tier is now **internal to `@org/ui`** (primitives + semantic theme live inside
  it), so no standalone tokens lib exists.

## `@org/ui` — the design-system package (structure, subpaths, build)

`@org/ui` is the single design-system package: the component library **plus** the
token/theme/icon foundation, each on its own subpath so consumers pull only what
they need. Everything below lives under `libs/ui/src/`.

| Subpath                 | Source                     | Contents                                                        | Boundary                |
| ----------------------- | -------------------------- | --------------------------------------------------------------- | ----------------------- |
| `@org/ui`               | `components/*`, `utils/cn` | React components + `cn`                                         | client (`"use client"`) |
| `@org/ui/icons`         | `icons/`                   | Lucide re-export                                                | client                  |
| `@org/ui/theme`         | `theme/`                   | theme registry, no-flash script, CSS generator, semantic tokens | **server-safe**         |
| `@org/ui/design-tokens` | `design-tokens/`           | raw primitive token values                                      | **server-safe**         |
| `@org/ui/styles/*`      | `theme/styles/*`           | Tailwind entry + generated CSS variables                        | CSS                     |

**Where to add things:**

- **New component** → `components/<Name>/` (7-file layout below), re-export from `src/index.ts`.
- **New icon** → nothing to add (the whole Lucide set is re-exported); edit `icons/` only to wrap/alias.
- **New primitive token** → `design-tokens/primitives/<group>/`, re-export up to `design-tokens/index.ts`.
- **New semantic token** → `theme/semantic-tokens/`, then map it in `theme/styles/theme.css` (`@theme inline`).
- **New theme** → add an entry to `theme/themes/themes.ts`, then regenerate CSS (below).

**Build pipeline — regenerate CSS after ANY token/theme change:**

```bash
pnpm tokens:build   # nx run @org/ui:build-css → rewrites theme/styles/themes.generated.css
```

**Bundling rules (`libs/ui/vite.config.mts`) — READ before adding a subpath:**

- Each subpath is a separate **vite entry** (`index`, `icons`, `theme`, `design-tokens`).
- The build stamps `"use client";` on every chunk **except** the server-safe
  entries (`theme`, `design-tokens`), via the conditional `banner`. Server code —
  the app's `layout.tsx` no-flash script and the `build-css` Node script — imports
  those at prerender/build time; stamping `"use client"` on them (or on a chunk
  they import) breaks Next.js server prerender.
- **Adding a new server-safe runtime subpath to `@org/ui`?** Do all three: add the
  vite entry, add the `./<name>` export in `package.json`, AND add its chunk name
  to the banner exemption. New client/interactive subpaths need no banner change.
- Runtime deps stay **external** (react, radix, lucide, `@org/types/constants`, …);
  workspace deps used at build time resolve from `node_modules` symlinks.

## Styling & Tailwind content sources (no deep relative paths)

In CSS, reference workspace libs by their `@org/*` package name — never deep
relative paths (`../../../../libs/...`).

- Import the shared Tailwind layer: `@import '@org/ui/styles/theme.css';`
  (via the `"./styles/*"` export in `libs/ui/package.json`, sourced from
  `libs/ui/src/theme/styles/`).
- Register a lib as a Tailwind content source through its node_modules symlink:
  `@source '../../node_modules/@org/ui/src';` (Tailwind's idiom for scanning a
  dependency — the `../../node_modules/` prefix is required).
- Do NOT use bare `@source '@org/ui'` / `@source '@org/ui/**/*'` — Tailwind v4
  treats it as a literal path and scans nothing.
- The app's own `src/` files are auto-detected — no `@source` needed.

## Monorepo layout — apps by tier, e2e separate

```
apps/frontend/<name>    # frontend apps  (e.g. apps/frontend/web-app → @org/web-app)
apps/backend/<name>     # backend services (e.g. apps/backend/core-api → @org/core-api)
e2e/frontend/<name>-e2e # e2e tests mirror apps/, kept OUT of apps/
e2e/backend/<name>-e2e
libs/*                  # shared libraries
```

- New frontend → `apps/frontend/<name>`; new backend → `apps/backend/<name>`;
  new e2e → `e2e/<tier>/<name>-e2e` (add app to `implicitDependencies`). Avoid
  generic names like `web`/`api`.
- Use `nx g @nx/workspace:move` to relocate/rename; then manually fix what it
  misses: root `package.json` scripts, `.changeset` ignore, `pnpm-workspace.yaml`
  globs, project `package.json` `name`, playwright `webServer.command`,
  `dependsOn` strings.
- pnpm globs: `apps/frontend/*`, `apps/backend/*`, `e2e/frontend/*`,
  `e2e/backend/*`, `libs/*`.
- Jest `.cts` configs must be CommonJS (`require`/`module.exports`), not ESM.

## Frontend app structure — pages vs features vs components

Inside every frontend app (`apps/frontend/<name>/src`), classify code by role.
**Do not dump everything under `components/`** — put each unit where its role says.

```
apps/frontend/<name>/src/
├── app/          # Next.js App Router ONLY — routes: layout.tsx, page.tsx, route groups.
│                 #   Pages stay THIN: compose features + UI; no business logic or data fetching.
├── features/     # domain slices (users/, auth/, attendance/, fees/ ...). A feature owns its own
│   └── users/    #   UI + logic, colocated:
│       ├── components/   #   feature-scoped components (each its own folder + barrel)
│       │   └── users-panel/
│       ├── hooks/        #   feature-scoped hooks (impl stays here; contract → @org/types/frontend)
│       └── index.ts      #   feature barrel — the feature's public surface
├── components/   # app-WIDE presentational pieces shared across features but too app-specific
│                 #   for @org/ui (app chrome/glue). Generic + reusable → @org/ui instead.
├── providers/    # app-wide React context providers (theme-provider, ...)
├── services/     # data-access layer: typed service registry (implements @org/types/frontend
│                 #   contracts), consumed app-wide via `services.<x>.<method>()`. SHARED — not
│                 #   feature-local, because it's one registry wired behind interfaces.
├── http/         # shared typed HTTP client (infra the services build on)
├── hooks/        # app-wide hooks — app-based config, STAY in the app (never a shared lib)
├── config/       # app-local runtime config (env access, site config) — reads app-specific
│                 #   env, so it STAYS in the app; implements @org/types config contracts
└── utils/        # app-local pure helpers      (add when needed; never a folder named `lib`)
```

- **Page (`app/**/page.tsx`)** = a route. Keep it thin: assemble a feature and
  layout, wire params/metadata. No fetching, business rules, or big JSX blobs.
- **Feature (`features/<domain>/`)** = one product capability (a domain slice).
  Bundles its own `components/` + `hooks/` and consumes the shared `services/`
  layer for data. Its `index.ts` is the only surface other code imports — reach
  into a feature via `@/features/<domain>`, never a deep path. (Its
  interfaces/contracts live in `@org/types/frontend`, not the feature — see below.)
- **App component (`components/`)** = presentational piece reused across features
  but tied to this app. If it becomes generic and reusable, **promote it to
  `@org/ui`** (see rule below).
- **Data access is a shared layer, not per-feature**: HTTP implementations live in
  `services/` and are exposed through one typed registry; the transport is
  `http/`. Features (and pages) call `services`, never `axios`/`fetch` directly.
- Every unit still follows **One folder per unit** — its own folder + `index.ts`
  barrel (no loose `.tsx` directly under `components/`, `features/<domain>/`, etc.);
  grouping folders (`features/<domain>/components/`) keep their own barrel too.

### Imports inside an app — use the `@/*` alias across folders

Every frontend app maps `@/*` → `./src/*` (tsconfig `paths`). Use it so moving a
file never breaks imports:

- **Cross-folder / cross-layer** (page→feature, feature→services, component→
  provider) → alias: `@/features/health`, `@/services`, `@/providers/theme-provider`.
- **Same unit or sibling within the same grouping** (a barrel re-exporting the
  folder next to it) → relative: `./health-card`, `../hooks`.
- Never chain `../../../` across layers — that's the signal to switch to `@/`.

### Types & hooks — declare interfaces in `@org/types`, keep hooks in the app

**A frontend app declares NO interfaces.** Every interface — component `Props`,
hook return contracts, service params, view models, the service-registry shape —
lives in `@org/types` (`@org/types/frontend` for frontend-only; domain models in
`@org/types/common`). The app **imports** them, never declares them:

```ts
// component / hook in the app
import type { UseHealth, PageHeaderProps } from '@org/types/frontend';
```

- Put frontend view models + hook contracts in a `@org/types/src/tiers/frontend/<unit>/`
  folder (e.g. `health-view/`, `page-header/`, `services-registry/`) and
  re-export from `tiers/frontend/index.ts`. No `.types.ts` files and no `interface`/`type`
  declarations inside `apps/frontend/*`.
- `@org/types` is shared with the **backend**, so it must not depend on
  frontend-only libs. The one allowed exception: a **private, non-exported**
  shape whose type needs a FE-only lib (`@org/ui/theme` `ThemeName`, `@org/ui/icons`
  `LucideIcon`) may stay as an **inline type literal** in the app — moving it
  would drag theme/icons into `@org/types`. Never do this for an exported or
  shared contract. (`react` is fine as a **dev/peer** dep of `@org/types` for
  `ReactNode` in `Props` — it's type-only and erased, so the backend is unaffected.)

**Hooks are app-based config — they STAY in the app.** Custom hooks live in the
frontend (`src/hooks/` app-wide, `features/<domain>/hooks/` feature-scoped),
**not** in a shared lib, because they wire app `services`/providers and can't be
imported by a lib. Only the hook's **return contract** goes to `@org/types/frontend`.

## Reusable components live in `@org/ui` — build there first

**Common components come from `@org/ui` alone.** Every generic, reusable
presentational component lives **only** in `@org/ui`
(`libs/ui/src/components/<Name>/`) and is imported from `@org/ui` — do NOT create,
copy, or fork one inside an app. If a generic component doesn't exist yet, ADD it
to `@org/ui` so every app shares one implementation; apps hold only app-specific
composition, never a second copy of a shared component.

Decision rule — where does a component go?

- **Generic + presentation-only** (props in, events out; no data fetching,
  routing, auth, or app context) → `@org/ui`. Examples: `Button`, `Card`,
  `Modal`, `Table`, `Tabs`, `Select`, `Tooltip`, `Pagination`, and the reusable
  app-shell chrome `AppHeader` / `AppFooter` / `SideNav`.
- **App chrome that needs routing/auth/context → SPLIT it, don't keep it in the
  app.** Put the presentational shell in `@org/ui` as a **prop-driven** component
  and inject the app concerns from a thin app wrapper. `@org/ui` must never import
  `next/*`, app providers, `services`, or auth — pass them in: a link via a
  `LinkComponent` prop (defaults to `<a>`), the active route as `activeHref`,
  drawer state + callbacks (`onMenuClick`, `onClose`), and controls as
  `children`/slots. Example: `@org/ui`'s `AppHeader`/`SideNav` + the web app's
  thin `app-header`/`app-sidebar` wrappers that inject `<Link>`, `usePathname`,
  `useSidebar`, and `clearAuthToken`. This is how header/footer/side-nav become
  reusable across apps.
- **Truly app-specific / composed** (no generic shell to extract) → the app under
  `features/<domain>/components/` or app-wide `components/`. Examples:
  `theme-switcher` (uses theme context), `users-panel` (fetches).
- When an app component grows generic and is (or will be) needed by another
  feature/app, **promote it into `@org/ui`** and import it back.
- New `@org/ui` component follows the lib's conventions: own `PascalCase` folder
  with `Name.tsx`, `Name.styles.ts`, `Name.types.ts`, `Name.test.tsx`,
  `Name.stories.tsx`, `index.ts`; tokens only (no hardcoded colors/px); re-export
  from `libs/ui/src/index.ts`.
- **A Storybook story (`Name.stories.tsx`) is mandatory** — cover variants, sizes,
  states and a playground so the component can be developed and verified
  **standalone** (in isolation, independent of any app) via `pnpm storybook`. A
  new or changed `@org/ui` component isn't done until its story renders standalone.

## Folder naming

Do **not** create a folder named `lib` inside any project — source sits directly
under `src/` (only the top-level `libs/` grouping keeps that name).

## One folder per unit (components, hooks, types, utils, constants, everything)

**Every unit lives in its own folder — never loose source files directly under
`src/` (or under a tier/grouping folder).** This applies to _all_ libs, not just
components and hooks: a component, a hook, a util/helper, a type/contract module,
a constant group, a config accessor, a theme concern, a token group — each gets
its own folder that groups the unit with all its siblings (test, styles, types,
story, README) and exposes a barrel `index.ts`. Each barrel up the tree
re-exports from the folders below it, up to the lib's root `src/index.ts`.

```
libs/types/src/constants/
├── index.ts                       # export * from './pagination/index.js'
└── pagination/
    ├── index.ts                   # export * from './pagination.js'
    ├── pagination.ts
    └── pagination.spec.ts

libs/ui/src/components/Button/     # Button.tsx, .styles.ts, .types.ts, .test.tsx, .stories.tsx, README.md, index.ts

libs/types/src/tiers/common/      # tier folder (tiers/{common|frontend|backend}) with its own index.ts barrel
├── index.ts                       # re-exports every unit folder below
├── api/        (api.ts, index.ts)
├── health/     (health.ts, index.ts)
└── config/     (config.ts, index.ts)

libs/ui/src/utils/
└── cn/         (cn.ts, cn.spec.ts, index.ts)
```

- Folder name matches the unit: `kebab-case` for hooks/utils/types/constants
  (`use-media-query`, `cn`, `crud-service`, `pagination`); `PascalCase` for
  components (`Button`).
- This holds even for the **only** unit in a lib — the folder is required from
  the first one, so the pattern stays consistent as more are added. (A single
  file with several cohesive exports is split into one folder per group, e.g.
  `constants` → `app/`, `pagination/`, `api/`.)
- Same-unit siblings (`*.spec.ts`, `*.styles.ts`, `*.types.ts`, `*.stories.tsx`,
  `README.md`) go **inside** that folder, not beside it under `src/`.
- Tier/grouping folders (e.g. `types/tiers`, `types/tiers/{common|frontend|backend}`,
  `types/constants`, `ui/components`, `ui/design-tokens/primitives`, `ui/theme`) keep their own
  barrel `index.ts`; only _units_ become leaf folders — never leave a bare `.ts`
  next to the tier barrel.
- Intra-lib imports reference a sibling unit through its folder barrel
  (`../themes/index.js`), never a deep file path.
