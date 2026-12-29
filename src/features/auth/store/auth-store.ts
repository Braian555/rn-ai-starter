import { create } from 'zustand';

import { fetchMe } from '../api/auth-api';
import { ApiError } from '@/shared/lib/api-client';
import { queryClient } from '@/shared/lib/query-client';
import { secureStorage } from '@/shared/lib/secure-storage';

export type User = { id: string; email: string; name: string };
export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated';

const TOKEN_KEY = 'auth.token';

type AuthState = {
  status: AuthStatus;
  token: string | null;
  user: User | null;
  signIn: (session: { token: string; user: User }) => Promise<void>;
  signOut: () => Promise<void>;
  restore: () => Promise<void>;
};

const isInvalidToken = (error: unknown) => error instanceof ApiError && error.status === 401;

export const useAuthStore = create<AuthState>((set) => ({
  status: 'loading',
  token: null,
  user: null,
  signIn: async ({ token, user }) => {
    await secureStorage.set(TOKEN_KEY, token);
    set({ status: 'authenticated', token, user });
  },
  signOut: async () => {
    await secureStorage.remove(TOKEN_KEY);
    set({ status: 'unauthenticated', token: null, user: null });
    // Cached server data belongs to the user who just left.
    queryClient.clear();
  },
  restore: async () => {
    try {
      const token = await secureStorage.get(TOKEN_KEY);
      if (token) {
        const user = await fetchMe(token);
        return set({ status: 'authenticated', token, user });
      }
    } catch (error) {
      // Keep the token on network or storage failures so the next launch can retry.
      if (isInvalidToken(error)) await secureStorage.remove(TOKEN_KEY).catch(() => undefined);
    }
    set({ status: 'unauthenticated', token: null, user: null });
  },
}));
