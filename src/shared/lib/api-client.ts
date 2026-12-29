import { env } from '@/shared/config/env';

export const REQUEST_TIMEOUT_MS = 15_000;

/**
 * - `http`: the server answered with a non-2xx status
 * - `timeout`: no complete answer within `REQUEST_TIMEOUT_MS`
 * - `network`: the request never completed (offline, DNS, TLS...)
 * - `parse`: the server answered 2xx, but the body is not JSON
 */
export type ApiErrorKind = 'http' | 'timeout' | 'network' | 'parse';

export class ApiError extends Error {
  readonly kind: ApiErrorKind;
  /** HTTP status, when the server answered. */
  readonly status: number | undefined;

  constructor(message: string, options: { kind: ApiErrorKind; status?: number; cause?: unknown }) {
    super(message, { cause: options.cause });
    this.name = 'ApiError';
    this.kind = options.kind;
    this.status = options.status;
  }
}

function parseBody(text: string, status: number): unknown {
  if (text.trim() === '') return null;
  try {
    return JSON.parse(text);
  } catch (cause) {
    throw new ApiError('Response body is not valid JSON', { kind: 'parse', status, cause });
  }
}

async function request(url: string, init?: RequestInit): Promise<unknown> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      ...init,
      headers: { 'Content-Type': 'application/json', ...init?.headers },
      signal: controller.signal,
    });
    const { status } = response;
    if (!response.ok) {
      throw new ApiError(`Request failed with status ${status}`, { kind: 'http', status });
    }
    return status === 204 ? null : parseBody(await response.text(), status);
  } catch (cause) {
    if (cause instanceof ApiError) throw cause;
    if (controller.signal.aborted) {
      throw new ApiError('Request timed out', { kind: 'timeout', cause });
    }
    throw new ApiError('Network request failed', { kind: 'network', cause });
  } finally {
    clearTimeout(timer);
  }
}

/** Minimal fetch wrapper. Always validate the returned `unknown` with zod at the API boundary. */
export function createApiClient(baseUrl: string) {
  const send = (method: string, path: string, body?: unknown) =>
    request(`${baseUrl}${path}`, {
      method,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  return {
    get: (path: string) => request(`${baseUrl}${path}`),
    post: (path: string, body?: unknown) => send('POST', path, body),
    put: (path: string, body?: unknown) => send('PUT', path, body),
    delete: (path: string) => request(`${baseUrl}${path}`, { method: 'DELETE' }),
  };
}

/** Client for your own backend (`EXPO_PUBLIC_API_URL`). Third-party APIs get their own client. */
export const apiClient = createApiClient(env.apiUrl);
