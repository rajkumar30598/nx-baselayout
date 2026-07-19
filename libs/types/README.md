# @org/types — shared types + constants

The shared package for cross-app **type contracts** and **runtime constants**,
each on its own subpath.

| Subpath                | Source (`src/`)   | Contents                                                               |
| ---------------------- | ----------------- | ---------------------------------------------------------------------- |
| `@org/types/common`    | `tiers/common/`   | types used by BOTH frontend and backend (domain models, API envelopes) |
| `@org/types/frontend`  | `tiers/frontend/` | frontend-only types (service contracts, view models, HTTP opts)        |
| `@org/types/backend`   | `tiers/backend/`  | backend-only types (service / repository contracts)                    |
| `@org/types/constants` | `constants/`      | shared **runtime** constants (keys, defaults, names)                   |

The type tiers are grouped under `src/tiers/`; `src/constants/` (runtime values)
sits separately alongside it.

The bare `@org/types` re-exports `common` as a convenience alias; prefer the
explicit `@org/types/common`. The type entries (`.`, `/common`, `/frontend`,
`/backend`) are pure/erased — no runtime output. Only
`/constants` carries runtime JS. `common` must not import `frontend`/`backend`; `frontend`/`backend`
may import `common`, not each other.

## Where to add things

- **Type shared by both apps** → `src/tiers/common/<domain>/`, re-export from
  `tiers/common/index.ts`. Import with `@org/types/common`.
- **Frontend-only type** → `src/tiers/frontend/<name>/`, re-export from
  `tiers/frontend/index.ts`. Import with `@org/types/frontend`.
- **Backend-only type** → `src/tiers/backend/<name>/`, re-export from
  `tiers/backend/index.ts`. Import with `@org/types/backend`.
- **Shared constant** (any magic string/number) → `src/constants/<group>/`,
  re-export up to `constants/index.ts`. Import with `@org/types/constants`.

Implementations (classes, DTOs, HTTP clients) stay in their app/lib and
**implement** the interface from here — they are never declared in `apps/*`.

## Build

```bash
nx build @org/types   # tsc → dist/ preserving structure (dist/tiers/{common,frontend,backend}, dist/constants)
nx test @org/types    # Vitest
```
