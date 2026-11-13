import { apiClient } from '../api-client';

const mockFetch = jest.fn();

beforeEach(() => {
  mockFetch.mockReset();
  global.fetch = mockFetch as unknown as typeof fetch;
});

describe('apiClient', () => {
  it('returns parsed JSON on success', async () => {
    mockFetch.mockResolvedValue({ ok: true, status: 200, json: async () => ({ a: 1 }) });
    await expect(apiClient.get('/x')).resolves.toEqual({ a: 1 });
  });

  it('returns null on 204 and serializes the body', async () => {
    mockFetch.mockResolvedValue({ ok: true, status: 204 });
    await expect(apiClient.post('/x', { b: 2 })).resolves.toBeNull();
    expect(mockFetch.mock.calls[0][1]).toMatchObject({ method: 'POST', body: '{"b":2}' });
  });

  it('throws on a non-ok response', async () => {
    mockFetch.mockResolvedValue({ ok: false, status: 500 });
    await expect(apiClient.get('/x')).rejects.toThrow('status 500');
  });
});
