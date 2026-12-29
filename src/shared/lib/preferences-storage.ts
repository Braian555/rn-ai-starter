import * as SecureStore from 'expo-secure-store';

/** The prefix keeps tokens out at compile time: on web these values go to `localStorage`. */
export type PreferenceKey = `preferences.${string}`;

/** Own keychain service, so preferences never share an entry with the auth tokens. */
const options: SecureStore.SecureStoreOptions = { keychainService: 'preferences' };

/**
 * Non-sensitive UI preferences. Never store tokens or PII here: use `secureStorage`.
 * Reads are synchronous so the saved theme is applied before the splash screen hides.
 * Failures are ignored: a preference that cannot be read or saved must not break the app.
 */
export const preferencesStorage = {
  get: (key: PreferenceKey): string | null => {
    try {
      return SecureStore.getItem(key, options);
    } catch {
      return null;
    }
  },
  set: (key: PreferenceKey, value: string): void => {
    try {
      SecureStore.setItem(key, value, options);
    } catch {
      // The preference still applies until the app is closed.
    }
  },
};
