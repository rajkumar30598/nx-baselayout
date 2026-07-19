'use client';

import { useCallback, useEffect, useState } from 'react';
import type { HealthStatus } from '@org/types/common';
import type { UseHealth } from '@org/types/frontend';
import { services } from '@/services';

/**
 * Feature hook: owns the health-check state and talks to the shared `services`
 * layer (which hits the NestJS API via the typed HTTP client). Its return
 * contract ({@link UseHealth}) lives in `@org/types/frontend`.
 */
export function useHealth(): UseHealth {
  const [status, setStatus] = useState<HealthStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setStatus(await services.health.check());
    } catch (err) {
      setStatus(null);
      setError(err instanceof Error ? err.message : 'Failed to reach the API');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { status, loading, error, reload };
}
