import axios, { type AxiosInstance } from 'axios';
import { clearAuthToken, getAuthToken } from '@/utils/auth';

/**
 * Registers the shared axios interceptors on an instance:
 * - request: attach the auth token as a `Bearer` header.
 * - response: on 401 (expired/invalid session), clear the token and bounce to
 *   login. Any other error is re-thrown so the client's error normalization runs.
 */
export function registerInterceptors(client: AxiosInstance): void {
  client.interceptors.request.use((config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
      if (
        axios.isAxiosError(error) &&
        error.response?.status === 401 &&
        typeof window !== 'undefined'
      ) {
        clearAuthToken();
        window.location.href = '/';
      }
      return Promise.reject(error);
    },
  );
}
