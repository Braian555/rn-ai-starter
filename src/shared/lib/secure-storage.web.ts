import type { secureStorage as nativeSecureStorage } from './secure-storage';

const memory = new Map<string, string>();

/**
 * expo-secure-store has no web implementation. Secrets stay in memory on web, so a reload
 * signs the user out. Never use localStorage here: any injected script could read the token.
 */
export const secureStorage: typeof nativeSecureStorage = {
  get: async (key) => memory.get(key) ?? null,
  set: async (key, value) => {
    memory.set(key, value);
  },
  remove: async (key) => {
    memory.delete(key);
  },
};
