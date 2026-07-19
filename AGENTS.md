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
scatter interface definitions inside `apps/*` or other libs.** The lib is
organized by consumer:

```
libs/types/src/
├── tiers/                # type contracts, grouped by consumer
│   ├── common/           #   types used by BOTH frontend and backend (domain models,
│   │                     #     API envelopes, cross-cutting utility types)
│   ├── frontend/         #   frontend-only types (service contracts, view models, HTTP opts)
│   └── backend/          #   backend-only types (service/repository contracts)
└── constants/            # shared RUNTIME constants (separate — values, not types)
```

Import via subpath exports:

| Import                 | Use for                                                          |
| ---------------------- | ---------------------------------------------------------------- |
| `@org/types/common`    | common types — FE **and** BE (the bare `@org/types` is an alias) |
| `@org/types/frontend`  | frontend-only types                                              |
| `@org/types/backend`   | backend-only types                                               |
| `@org/types/constants` | shared runtime constants                                         |

### Where to add a new type (future work)

- **Domain model / entity, API request/response shape, anything both apps
  touch** → `libs/types/src/tiers/common/<domain>.ts`, re-export from
  `tiers/common/index.ts`. Import with `@org/types/common`.
- **Frontend contract** (a service interface the web app implements/consumes, a
  view model, a component-data shape) → `libs/types/src/tiers/frontend/<name>.ts`,
  re-export from `tiers/frontend/index.ts`. Import with `@org/types/frontend`.
- **Backend contract** (a service/repository interface the API implements) →
  `libs/types/src/tiers/backend/<name>.ts`, re-export from `tiers/backend/index.ts`.
  Import with `@org/types/backend`.
- Adding a new subfolder file? Just re-export it from that folder's `index.ts`;
  the subpath exports in `libs/types/package.json` already cover `frontend`/`backend`.
- Implementations (classes, NestJS services/DTOs, HTTP clients) stay in their
  app/lib and **implement** the interface from `@org/types` — e.g. the web
  `HttpUsersService implements UsersService` (`@org/types/frontend`), the API
  `UsersService implements CrudService<...>` (`@org/types/backend`).
- `common` may not import from `frontend`/`backend`; `frontend` and `backend` may import from
  `common` but not from each other.

## Library responsibilities — put code in its home lib

Every cross-cutting concern has a home — a dedicated **subpath** of one of the
two shared packages (`@org/ui` for the design system, `@org/types` for
types + constants). **Never hardcode, redefine, or scatter these in apps — import
from the owning subpath.** When you need a new one, add it there (and export it),
then import it.

| Concern                                                                                                    | Lib                             | Import from                                                      | What lives here                                        |
| ---------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------ |
| **Constants** (keys, defaults, limits, names, any magic string/number)                                     | `libs/types` (`src/constants`)  | `@org/types/constants`                                           | every shared literal/config value                      |
| **Design primitives** (colors, spacing, radius, shadow, typography, motion, opacity, breakpoints, z-index) | `libs/ui` (`src/design-tokens`) | `@org/ui/design-tokens`                                          | raw token values only                                  |
| **Semantic tokens + themes**                                                                               | `libs/ui` (`src/theme`)         | `@org/ui/theme`, `@org/ui/styles/theme.css`                      | theme definitions, CSS-variable mapping, theme helpers |
| **Icons**                                                                                                  | `libs/ui` (`src/icons`)         | `@org/ui/icons`                                                  | all icons (Lucide re-export)                           |
| **Reusable UI components**                                                                                 | `libs/ui`                       | `@org/ui`                                                        | presentational, props-in/events-out components         |
| **Types & interfaces**                                                                                     | `libs/types`                    | `@org/types/common`, `@org/types/frontend`, `@org/types/backend` | all interfaces (see section above)                     |

Rules of thumb:

- **Constants**: no magic strings/numbers in apps or libs — add them to
  `@org/types/constants` and import.
- **Runtime config is app-local**, not a shared lib. Each app owns its `config/`
  (`src/config/` in both the frontend and backend), composing `@org/types/constants`
  and implementing the `@org/types` config contracts (`SiteConfig`, `ServerEnv`).
  Env access (`getApiBaseUrl`, `getServerEnv`) lives there — it reads app-specific
  env and can differ per app, so it does not go in a shared lib.
- **Icons**: import from `@org/ui/icons`, never `lucide-react` directly.
- **Colors / spacing / radius / etc.**: components use semantic Tailwind tokens
  backed by `@org/ui/theme`; never hardcode a hex, px, or rem in a component.
- **Hooks**: custom hooks stay in the app (`src/hooks/` app-wide,
  `features/<domain>/hooks/` feature-scoped) — they wire app services/providers,
  so they can't live in a shared lib. Only the hook's return contract goes in
  `@org/types/frontend`.
- **UI — common components come from `@org/ui` alone**: every generic, reusable
  presentational component lives **only** in `@org/ui` (`libs/ui/src/components/`)
  and is imported from `@org/ui`. Never re-implement, copy, or fork a common
  component inside an app — if it's generic, add/extend it in `@org/ui` and import
  it back. Apps hold only app-specific composition (feature layouts that wire
  context/services), never a second copy of a shared component.
- **App chrome (header / footer / side-nav) is reusable — SPLIT it**: the
  presentational shell lives in `@org/ui` as a **prop-driven** component
  (`AppHeader`, `AppFooter`, `SideNav`); the app keeps only a thin wrapper that
  injects routing/auth/context. `@org/ui` never imports `next/*`, app providers,
  `services`, or auth — pass them in: a `LinkComponent` prop (defaults to `<a>`),
  `activeHref`, drawer state + `onMenuClick`/`onClose`, and controls as
  `children`/slots. (See the web app's `app-header`/`app-sidebar` wrappers.)
- **Every `@org/ui` component ships a Storybook story for standalone check**: a
  `<Name>.stories.tsx` is **mandatory** (part of the 7-file layout), covering
  variants, sizes, states and a playground so the component can be developed and
  verified **in isolation** — independent of any app. A new/changed `@org/ui`
  component isn't done until its story renders standalone in `pnpm storybook`.
- **Responsive by default**: every page/screen MUST work across all screen sizes
  — mobile, tablet and desktop. Build mobile-first (base styles for small
  screens, layer up with `sm:`/`md:`/`lg:`/`xl:` breakpoints); no fixed pixel
  widths or horizontal overflow. Collapse side navigation into a hamburger/drawer
  on small screens, keep tap targets adequate, and verify each new page at a
  mobile width (~375px) before considering it done.
- **Dependency direction** (enforced by ESLint tags): app → ui / util; ui → util;
  util → util. So `@org/ui` (`type:ui`) may import `@org/types` (`type:util`, e.g.
  `@org/types/constants`) but never an app; an app may import either package, but a
  lib never imports an app. Only two shared packages remain: `@org/ui` and
  `@org/types`. The old `type:tokens` tier (primitives, semantic theme, icons) now
  lives **inside `@org/ui`** and the shared constants inside `@org/types`, all
  exposed via subpaths — so no standalone tokens/constants/theme/icons lib exists.

## `@org/ui` — the design-system package (structure, subpaths, build)

`@org/ui` is the single design-system package: the component library **plus** the
token / theme / icon foundation, each on its own subpath. All of it lives under
`libs/ui/src/`.

| Subpath                 | Source                     | Contents                                                        | Boundary                |
| ----------------------- | -------------------------- | --------------------------------------------------------------- | ----------------------- |
| `@org/ui`               | `components/*`, `utils/cn` | React components + `cn`                                         | client (`"use client"`) |
| `@org/ui/icons`         | `icons/`                   | Lucide re-export                                                | client                  |
| `@org/ui/theme`         | `theme/`                   | theme registry, no-flash script, CSS generator, semantic tokens | **server-safe**         |
| `@org/ui/design-tokens` | `design-tokens/`           | raw primitive token values                                      | **server-safe**         |
| `@org/ui/styles/*`      | `theme/styles/*`           | Tailwind entry + generated CSS variables                        | CSS                     |

**Where to add things (future work):**

- **New component** → `components/<Name>/` (7-file layout, incl. a **mandatory**
  `<Name>.stories.tsx` for standalone Storybook check), re-export from `src/index.ts`.
  Reusable app chrome lives here too — `AppHeader`, `AppFooter`, `SideNav` are
  prop-driven (routing/auth/context injected), consumed via thin app wrappers.
- **New icon** → nothing to add (whole Lucide set is re-exported); edit `icons/` only to wrap/alias.
- **New primitive token** → `design-tokens/primitives/<group>/`, re-export up to `design-tokens/index.ts`.
- **New semantic token** → `theme/semantic-tokens/`, then map it in `theme/styles/theme.css` (`@theme inline`).
- **New theme** → add to `theme/themes/themes.ts`, then regenerate CSS:

  ```bash
  pnpm tokens:build   # nx run @org/ui:build-css → rewrites theme/styles/themes.generated.css
  ```

**Bundling rules (`libs/ui/vite.config.mts`) — read before adding a subpath:**

- Each subpath is a separate **vite entry** (`index`, `icons`, `theme`, `design-tokens`).
- The build stamps `"use client";` on every chunk **except** the server-safe
  entries (`theme`, `design-tokens`) via the conditional `banner`. The app's
  `layout.tsx` no-flash script and the `build-css` Node script import those at
  prerender / build time — stamping `"use client"` on them (or on a chunk they
  import) breaks Next.js server prerender.
- **Adding a new server-safe runtime subpath?** Do all three: add the vite entry,
  add the `./<name>` export in `package.json`, and add its chunk name to the
  banner exemption. Client/interactive subpaths need no banner change.

## Styling & Tailwind content sources (no deep relative paths)

In CSS, reference workspace libraries by their `@org/*` package name — **never**
deep relative paths like `../../../../libs/ui/src/theme/styles/theme.css`.

- **Import the shared Tailwind layer** via the package export:

  ```css
  @import '@org/ui/styles/theme.css';
  ```

  (Backed by the `"./styles/*"` entry in `libs/ui/package.json` `exports`,
  sourced from `libs/ui/src/theme/styles/`.)

- **Register a workspace lib as a Tailwind content source** through its
  `node_modules` symlink (Tailwind's documented idiom for scanning a
  dependency), so classes used only inside that lib get generated:

  ```css
  /* apps/frontend/web-app/src/app/global.css */
  @source '../../node_modules/@org/ui/src';
  ```

  The `../../node_modules/` prefix is required, but the lib is still named by
  its `@org/*` package. Do not point at `../../../../libs/ui/src`.

- **Do not** use a bare specifier like `@source '@org/ui'` or
  `@source '@org/ui/**/*'` — Tailwind v4 treats it as a literal relative path
  and silently scans nothing (classes go missing).

- The app's own files under `src/` are auto-detected — no `@source` needed for
  the app itself.

## Monorepo layout — apps by tier, e2e separate

Applications are grouped by tier, and end-to-end test projects live in their own
top-level `e2e/` tree that mirrors `apps/`. This lets many services be added per
tier without cluttering a flat `apps/` folder.

```
apps/
├── frontend/           # all frontend apps (Next.js, …)
│   └── web-app/        # @org/web-app
└── backend/            # all backend services (NestJS, …)
    └── core-api/       # @org/core-api

e2e/                    # end-to-end tests, mirrors apps/ (kept out of apps/)
├── frontend/
│   └── web-app-e2e/    # @org/web-app-e2e  (implicitDependencies: @org/web-app)
└── backend/
    └── core-api-e2e/   # @org/core-api-e2e (implicitDependencies: @org/core-api)

libs/                   # two shared packages, each exposing subpaths:
├── ui/                 #   @org/ui    — design system (components, icons, theme, design-tokens, styles)
└── types/              #   @org/types — shared types (common, fe, be) + runtime constants
```

Rules for adding a new app/service (future work):

- **New frontend** → `apps/frontend/<name>` (project `@org/<name>`). **New
  backend** → `apps/backend/<name>`. Don't use generic names like `web`/`api` —
  pick a meaningful one (`admin`, `storefront`, `billing-service`, …).
- **New e2e** → `e2e/frontend/<name>-e2e` or `e2e/backend/<name>-e2e`, with the
  app added to `implicitDependencies`.
- Prefer `nx g @nx/workspace:move` to relocate/rename a project — it rewrites
  most references. Afterward, manually check: the root `package.json` scripts,
  `.changeset/config.json` ignore list, `pnpm-workspace.yaml` globs, each
  project's `package.json` `name`, playwright `webServer.command`, and any
  `dependsOn` target strings (the generator can miss these).
- Register new globs in `pnpm-workspace.yaml`: `apps/frontend/*`,
  `apps/backend/*`, `e2e/frontend/*`, `e2e/backend/*`, `libs/*`.
- Jest config files must be **CommonJS** (`require` / `module.exports`) in a
  `.cts` file — ESM (`import` / `export default`) fails to load under the
  workspace's TypeScript version.

## Folder naming

Do **not** create a folder named `lib` inside any project — source sits directly
under `src/` (only the top-level `libs/` grouping keeps that name).
