import { ApiError, apiClient, REQUEST_TIMEOUT_MS } from '../api-client';

const mockFetch = jest.fn();
const originalFetch = global.fetch;

beforeEach(() => {
  mockFetch.mockReset();
  global.fetch = mockFetch as unknown as typeof fetch;
});

afterEach(() => {
  jest.useRealTimers();
  global.fetch = originalFetch;
});

describe('apiClient', () => {
  it('returns parsed JSON on success', async () => {
    mockFetch.mockResolvedValue({ ok: true, status: 200, text: async () => '{"a":1}' });
    await expect(apiClient.get('/x')).resolves.toEqual({ a: 1 });
  });

  it('returns null on 204 and serializes the body', async () => {
    mockFetch.mockResolvedValue({ ok: true, status: 204 });
    await expect(apiClient.post('/x', { b: 2 })).resolves.toBeNull();
    expect(mockFetch.mock.calls[0][1]).toMatchObject({ method: 'POST', body: '{"b":2}' });
  });

  it('returns null when a successful response has an empty body', async () => {
    mockFetch.mockResolvedValue({ ok: true, status: 200, text: async () => '' });
    await expect(apiClient.delete('/x')).resolves.toBeNull();
  });

  it('throws an ApiError with the status on a non-ok response', async () => {
    mockFetch.mockResolvedValue({ ok: false, status: 500 });
    const error = await apiClient.get('/x').catch((e: unknown) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error).toMatchObject({
      kind: 'http',
      status: 500,
      message: 'Request failed with status 500',
    });
  });

  it('throws a parse ApiError when the body is not JSON', async () => {
    mockFetch.mockResolvedValue({ ok: true, status: 200, text: async () => '<html></html>' });
    await expect(apiClient.get('/x')).rejects.toMatchObject({
      name: 'ApiError',
      kind: 'parse',
      status: 200,
    });
  });

  it('throws a network ApiError without status when the request never completes', async () => {
    const cause = new TypeError('Network request failed');
    mockFetch.mockRejectedValue(cause);
    await expect(apiClient.get('/x')).rejects.toMatchObject({
      name: 'ApiError',
      kind: 'network',
      status: undefined,
      cause,
    });
  });

  it('aborts and throws a timeout ApiError when the server does not answer', async () => {
    jest.useFakeTimers();
    mockFetch.mockImplementation(
      (_url: string, init: RequestInit) =>
        new Promise((_resolve, reject) => {
          init.signal?.addEventListener('abort', () => reject(new Error('Aborted')));
        }),
    );
    const assertion = expect(apiClient.get('/x')).rejects.toMatchObject({
      name: 'ApiError',
      kind: 'timeout',
    });
    await jest.advanceTimersByTimeAsync(REQUEST_TIMEOUT_MS);
    await assertion;
  });
});
