import { API } from '@org/types/constants';
import type { ServerEnv } from '@org/types/backend';

/** Read + validate server env with sensible defaults. */
export function getServerEnv(env: NodeJS.ProcessEnv = process.env): ServerEnv {
  const nodeEnv = (env.NODE_ENV ?? 'development') as ServerEnv['nodeEnv'];
  const port = Number.parseInt(env.PORT ?? String(API.defaultPort), 10);
  return { nodeEnv, port: Number.isNaN(port) ? API.defaultPort : port };
}
