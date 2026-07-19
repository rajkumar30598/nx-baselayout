/**
 * `@org/types` — the single home for all shared interfaces + constants.
 *
 *   @org/types/common    → contracts used by BOTH frontend and backend
 *   @org/types/frontend  → frontend-only types (service contracts, view models)
 *   @org/types/backend   → backend-only types (service/repository contracts)
 *   @org/types/constants → shared runtime constants
 *
 * Each tier has its own explicit subpath (import from `@org/types/common`).
 * The root `@org/types` re-exports `common` as a convenience alias, since those
 * types are consumed on both sides.
 */
export * from './tiers/common/index.js';
