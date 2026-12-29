import { z } from 'zod';

import { ApiError } from '@/shared/lib/api-client';

import type { User } from '../store/auth-store';

export type Session = { token: string; user: User };

const MOCK_TOKEN_PREFIX = 'mock-token:';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const mockUser = (email: string): User => ({
  id: '1',
  email,
  name: email.split('@')[0] ?? 'there',
});

/**
 * MOCK auth API. Replace the body of these functions with real calls
 * (Supabase, Firebase, your REST API...) and keep the signatures.
 */
export async function login(input: { email: string; password: string }): Promise<Session> {
  await wait(400);
  // The mock has no server, so the token itself carries the email for `fetchMe` to read back.
  return { token: `${MOCK_TOKEN_PREFIX}${input.email}`, user: mockUser(input.email) };
}

/** Must reject with a 401 `ApiError` when the token is invalid: only then is it discarded. */
export async function fetchMe(token: string): Promise<User> {
  await wait(100);
  const email = z.email().safeParse(token.slice(MOCK_TOKEN_PREFIX.length));
  if (!token.startsWith(MOCK_TOKEN_PREFIX) || !email.success) {
    throw new ApiError('Invalid token', { kind: 'http', status: 401 });
  }
  return mockUser(email.data);
}
