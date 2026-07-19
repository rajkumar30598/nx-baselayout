import type { HealthStatus } from '../../common/index.js';

/**
 * Return contract of the app's `useHealth` hook. The implementation lives in the
 * app (it wires the shared `services` layer); only this contract lives here.
 */
export interface UseHealth {
  status: HealthStatus | null;
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
}
