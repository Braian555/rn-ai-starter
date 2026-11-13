import { fetchMe, login } from '../api/auth-api';

describe('auth api (mock)', () => {
  it('logs in and derives the name from the email', async () => {
    const session = await login({ email: 'jane@example.com', password: 'secret1' });
    expect(session.user).toMatchObject({ email: 'jane@example.com', name: 'jane' });
    expect(session.token.startsWith('mock-token')).toBe(true);
  });

  it('rejects an invalid token', async () => {
    await expect(fetchMe('bogus')).rejects.toThrow('Invalid token');
  });
});
