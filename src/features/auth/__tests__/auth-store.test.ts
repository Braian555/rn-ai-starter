import { ApiError } from '@/shared/lib/api-client';
import { queryClient } from '@/shared/lib/query-client';
import { secureStorage } from '@/shared/lib/secure-storage';

import * as authApi from '../api/auth-api';
import { useAuthStore } from '../store/auth-store';

const TOKEN_KEY = 'auth.token';
const jane = { email: 'jane@example.com', password: 'secret1' };

/** Signs in, then resets the in-memory state as if the app had been relaunched. */
async function signInAndRelaunch() {
  const session = await authApi.login(jane);
  await useAuthStore.getState().signIn(session);
  useAuthStore.setState({ status: 'loading', token: null, user: null });
  return session;
}

beforeEach(async () => {
  await secureStorage.remove(TOKEN_KEY);
  useAuthStore.setState({ status: 'loading', token: null, user: null });
});

afterEach(() => {
  jest.restoreAllMocks();
  queryClient.clear();
});

describe('auth store', () => {
  it('signs in and out', async () => {
    await useAuthStore.getState().signIn(await authApi.login(jane));
    expect(useAuthStore.getState().status).toBe('authenticated');

    await useAuthStore.getState().signOut();
    expect(useAuthStore.getState()).toMatchObject({
      status: 'unauthenticated',
      token: null,
      user: null,
    });
    expect(await secureStorage.get(TOKEN_KEY)).toBeNull();
  });

  it('clears cached server data on sign out', async () => {
    queryClient.setQueryData(['private'], { secret: true });
    await useAuthStore.getState().signOut();
    expect(queryClient.getQueryData(['private'])).toBeUndefined();
  });

  it('restores the same user who signed in', async () => {
    const session = await signInAndRelaunch();
    await useAuthStore.getState().restore();
    expect(useAuthStore.getState()).toMatchObject({
      status: 'authenticated',
      token: session.token,
      user: { email: 'jane@example.com', name: 'jane' },
    });
  });
});

describe('auth store restore errors', () => {
  it('is unauthenticated when no token is stored', async () => {
    await useAuthStore.getState().restore();
    expect(useAuthStore.getState().status).toBe('unauthenticated');
  });

  it('clears an invalid stored token', async () => {
    await secureStorage.set(TOKEN_KEY, 'tampered');
    await useAuthStore.getState().restore();
    expect(useAuthStore.getState().status).toBe('unauthenticated');
    expect(await secureStorage.get(TOKEN_KEY)).toBeNull();
  });

  it('is unauthenticated when reading the storage fails', async () => {
    jest.spyOn(secureStorage, 'get').mockRejectedValueOnce(new Error('keychain unavailable'));
    await useAuthStore.getState().restore();
    expect(useAuthStore.getState().status).toBe('unauthenticated');
  });

  it('is unauthenticated when removing an invalid token fails', async () => {
    await secureStorage.set(TOKEN_KEY, 'tampered');
    jest.spyOn(secureStorage, 'remove').mockRejectedValueOnce(new Error('keychain unavailable'));
    await useAuthStore.getState().restore();
    expect(useAuthStore.getState().status).toBe('unauthenticated');
  });

  it.each([
    ['network failure', new ApiError('Network request failed', { kind: 'network' })],
    ['timeout', new ApiError('Request timed out', { kind: 'timeout' })],
    ['server error', new ApiError('Request failed', { kind: 'http', status: 503 })],
  ])('keeps the token after a %s, so the next launch can restore it', async (_name, error) => {
    const { token } = await signInAndRelaunch();
    jest.spyOn(authApi, 'fetchMe').mockRejectedValueOnce(error);

    await useAuthStore.getState().restore();
    expect(useAuthStore.getState().status).toBe('unauthenticated');
    expect(await secureStorage.get(TOKEN_KEY)).toBe(token);

    await useAuthStore.getState().restore();
    expect(useAuthStore.getState().status).toBe('authenticated');
  });
});
