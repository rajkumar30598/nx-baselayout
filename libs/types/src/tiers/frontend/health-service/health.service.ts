import type { HealthStatus } from '../../common/index.js';

/** Frontend contract for the API health endpoint. */
export interface HealthService {
  check(): Promise<HealthStatus>;
}
