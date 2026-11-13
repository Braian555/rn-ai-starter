import { create } from 'zustand';

import { fetchMe } from '../api/auth-api';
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
  },
  restore: async () => {
    const token = await secureStorage.get(TOKEN_KEY);
    if (!token) return set({ status: 'unauthenticated' });
    try {
      const user = await fetchMe(token);
      set({ status: 'authenticated', token, user });
    } catch {
      await secureStorage.remove(TOKEN_KEY);
      set({ status: 'unauthenticated' });
    }
  },
}));
