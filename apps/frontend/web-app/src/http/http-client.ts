import axios, { type AxiosInstance } from 'axios';
import type { ApiError } from '@org/types/common';
import type { RequestOptions } from '@org/types/frontend';
import { getApiBaseUrl } from '@/config';
import { registerInterceptors } from './interceptors';

/** Error thrown for any non-2xx API response. */
export class HttpError extends Error implements ApiError {
  readonly statusCode: number;
  readonly code?: string;

  constructor(statusCode: number, message: string, code?: string) {
    super(message);
    this.name = 'HttpError';
    this.statusCode = statusCode;
    this.code = code;
  }
}

/**
 * Thin, typed `axios` wrapper. One place owns the base URL, JSON handling,
 * and error normalization; services build on top of it.
 */
export class HttpClient {
  private readonly client: AxiosInstance;

  constructor(baseUrl: string = getApiBaseUrl()) {
    this.client = axios.create({
      baseURL: baseUrl,
      headers: { 'Content-Type': 'application/json' },
    });
    registerInterceptors(this.client);
  }

  async request<T>(path: string, options: RequestOptions = {}): Promise<T> {
    const { method = 'GET', body, query, headers, signal } = options;
    try {
      const response = await this.client.request<T>({
        url: path,
        method,
        params: query,
        data: body,
        headers,
        signal,
      });
      return response.data;
    } catch (error) {
      throw toHttpError(error);
    }
  }

  get<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(path, { ...options, method: 'GET' });
  }

  post<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(path, { ...options, method: 'POST', body });
  }

  patch<T>(path: string, body?: unknown, options?: RequestOptions): Promise<T> {
    return this.request<T>(path, { ...options, method: 'PATCH', body });
  }

  delete<T>(path: string, options?: RequestOptions): Promise<T> {
    return this.request<T>(path, { ...options, method: 'DELETE' });
  }
}

/** Normalize any axios/unknown failure into a typed {@link HttpError}. */
function toHttpError(error: unknown): HttpError {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status ?? 0;
    const data = error.response?.data as
      | (Partial<ApiError> & { error?: string; message?: string | string[] })
      | undefined;

    let message = error.message;
    if (data?.message) {
      message = Array.isArray(data.message)
        ? data.message.join(', ')
        : data.message;
    }
    return new HttpError(status, message, data?.code ?? data?.error);
  }

  return new HttpError(
    0,
    error instanceof Error ? error.message : 'Request failed',
  );
}

/** Default shared client instance. */
export const httpClient = new HttpClient();
