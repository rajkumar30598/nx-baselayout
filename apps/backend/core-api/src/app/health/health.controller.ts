import { Controller, Get } from '@nestjs/common';
import type { HealthStatus } from '@org/types/common';

/** Liveness endpoint, mounted at `/api/health`. */
@Controller('health')
export class HealthController {
  @Get()
  check(): HealthStatus {
    return {
      status: 'ok',
      service: '@org/core-api',
      timestamp: new Date().toISOString(),
    };
  }
}
