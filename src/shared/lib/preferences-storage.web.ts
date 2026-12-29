import type { preferencesStorage as nativePreferencesStorage } from './preferences-storage';

/**
 * Non-sensitive UI preferences, kept in `localStorage` to survive a reload. Never store tokens
 * here. `window` is missing during static rendering, and `localStorage` throws when blocked.
 */
export const preferencesStorage: typeof nativePreferencesStorage = {
  get: (key) => {
    if (typeof window === 'undefined') return null;
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set: (key, value) => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // The preference still applies until the page is reloaded.
    }
  },
};
