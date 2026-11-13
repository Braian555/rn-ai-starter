import { env } from '@/shared/config/env';

async function request(path: string, init?: RequestInit): Promise<unknown> {
  const response = await fetch(`${env.apiUrl}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  return response.status === 204 ? null : response.json();
}

/** Minimal fetch wrapper. Always validate the returned `unknown` with zod at the API boundary. */
export const apiClient = {
  get: (path: string) => request(path),
  post: (path: string, body?: unknown) =>
    request(path, { method: 'POST', body: body === undefined ? undefined : JSON.stringify(body) }),
  put: (path: string, body?: unknown) =>
    request(path, { method: 'PUT', body: body === undefined ? undefined : JSON.stringify(body) }),
  delete: (path: string) => request(path, { method: 'DELETE' }),
};
