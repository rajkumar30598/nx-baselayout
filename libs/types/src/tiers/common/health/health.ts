/** Health/liveness contract shared by the API and the web health service. */
export interface HealthStatus {
  status: 'ok';
  service: string;
  timestamp: string;
}
