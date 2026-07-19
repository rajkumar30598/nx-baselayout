import type { HealthStatus } from '@org/types/common';
import type { HealthService } from '@org/types/frontend';
import { HttpClient, httpClient } from '@/http';

/** HTTP-backed implementation of {@link HealthService}. */
export class HttpHealthService implements HealthService {
  constructor(private readonly http: HttpClient = httpClient) {}

  check(): Promise<HealthStatus> {
    return this.http.get<HealthStatus>('/health');
  }
}
