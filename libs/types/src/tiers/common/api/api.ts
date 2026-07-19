/** API transport contracts shared by the backend and the frontend. */

/** Standard paginated API envelope. */
export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
}

/** Standard API error shape returned by `@org/core-api`. */
export interface ApiError {
  statusCode: number;
  message: string;
  code?: string;
}
