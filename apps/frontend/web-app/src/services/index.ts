/**
 * Service registry.
 *
 * Wires concrete implementations to the shared HTTP client and exposes them
 * behind their interfaces. Import services from here so call sites depend on
 * the contract, not the implementation:
 *
 *   import { services } from '@/services';
 *   const status = await services.health.check();
 */
import type { Services } from '@org/types/frontend';
import { HttpHealthService } from './health';

export const services: Services = {
  health: new HttpHealthService(),
};

export type { HealthService, HealthStatus } from './health';
