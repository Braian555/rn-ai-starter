import { fetchMe, login } from '../api/auth-api';

describe('auth api (mock)', () => {
  it('logs in and derives the name from the email', async () => {
    const session = await login({ email: 'jane@example.com', password: 'secret1' });
    expect(session.user).toMatchObject({ email: 'jane@example.com', name: 'jane' });
    expect(session.token.startsWith('mock-token')).toBe(true);
  });

  it('returns the user who logged in', async () => {
    const session = await login({ email: 'jane@example.com', password: 'secret1' });
    await expect(fetchMe(session.token)).resolves.toEqual(session.user);
  });

  it.each(['bogus', 'mock-token:', 'mock-token:not-an-email'])(
    'rejects the invalid token "%s" with a 401',
    async (token) => {
      await expect(fetchMe(token)).rejects.toMatchObject({
        name: 'ApiError',
        message: 'Invalid token',
        status: 401,
      });
    },
  );
});
