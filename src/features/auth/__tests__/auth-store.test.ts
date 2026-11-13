import { useAuthStore } from '../store/auth-store';

describe('auth store', () => {
  beforeEach(() => useAuthStore.setState({ status: 'unauthenticated', token: null, user: null }));

  it('signs in and out', async () => {
    const user = { id: '1', email: 'a@b.co', name: 'a' };
    await useAuthStore.getState().signIn({ token: 'mock-token-1', user });
    expect(useAuthStore.getState().status).toBe('authenticated');

    await useAuthStore.getState().signOut();
    expect(useAuthStore.getState().user).toBeNull();
  });

  it('restores a session from secure storage', async () => {
    await useAuthStore.getState().signIn({
      token: 'mock-token-2',
      user: { id: '1', email: 'a@b.co', name: 'a' },
    });
    useAuthStore.setState({ status: 'loading', token: null, user: null });
    await useAuthStore.getState().restore();
    expect(useAuthStore.getState().status).toBe('authenticated');
  });
});
