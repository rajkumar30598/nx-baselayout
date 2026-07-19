import type { HealthService } from '../health-service/index.js';

/**
 * Shape of the app's service registry. The app wires concrete implementations;
 * this contract lives in `@org/types/frontend` so call sites depend on the interface.
 * Register each new resource's service here as the app grows.
 */
export interface Services {
  health: HealthService;
}
