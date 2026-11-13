import type { User } from '../store/auth-store';

export type Session = { token: string; user: User };

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * MOCK auth API. Replace the body of these functions with real calls
 * (Supabase, Firebase, your REST API...) and keep the signatures.
 */
export async function login(input: { email: string; password: string }): Promise<Session> {
  await wait(400);
  const name = input.email.split('@')[0] ?? 'there';
  return { token: `mock-token-${Date.now()}`, user: { id: '1', email: input.email, name } };
}

export async function fetchMe(token: string): Promise<User> {
  await wait(100);
  if (!token.startsWith('mock-token')) throw new Error('Invalid token');
  return { id: '1', email: 'demo@example.com', name: 'demo' };
}
