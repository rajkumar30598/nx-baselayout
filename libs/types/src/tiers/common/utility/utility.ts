/** Generic utility types shared across the whole workspace. */

export type Nullable<T> = T | null;
export type Maybe<T> = T | null | undefined;
export type Dict<T = unknown> = Record<string, T>;

/** A value that may still be loading. */
export type Loadable<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: string };
