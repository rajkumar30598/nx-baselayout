/** Frontend HTTP-client contracts (transport-agnostic). */

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface RequestOptions {
  /** HTTP method (defaults to GET). */
  method?: HttpMethod;
  /** Extra request headers. */
  headers?: Record<string, string>;
  /** Query params appended to the URL. */
  query?: Record<string, string | number | undefined>;
  /** JSON-serializable request body. */
  body?: unknown;
  /** Optional abort signal to cancel the request. */
  signal?: AbortSignal;
}
