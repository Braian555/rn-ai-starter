import * as SecureStore from 'expo-secure-store';

import { preferencesStorage } from '../preferences-storage.web';

const originalStorage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
const originalWindow = Object.getOwnPropertyDescriptor(globalThis, 'window');

function restoreGlobal(name: string, descriptor: PropertyDescriptor | undefined) {
  if (descriptor) Object.defineProperty(globalThis, name, descriptor);
  else Reflect.deleteProperty(globalThis, name);
}

afterEach(() => {
  restoreGlobal('window', originalWindow);
  restoreGlobal('localStorage', originalStorage);
});

describe('preferencesStorage (web)', () => {
  it('keeps values in localStorage, so they survive a reload', () => {
    const store = new Map<string, string>();
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => store.set(key, value),
      },
    });
    expect(preferencesStorage.get('preferences.theme')).toBeNull();
    preferencesStorage.set('preferences.theme', 'dark');
    expect(store.get('preferences.theme')).toBe('dark');
    expect(preferencesStorage.get('preferences.theme')).toBe('dark');
    expect(SecureStore.setItem).not.toHaveBeenCalled();
  });

  it('does not throw when the browser blocks localStorage', () => {
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get: () => {
        throw new Error('SecurityError');
      },
    });
    expect(preferencesStorage.get('preferences.theme')).toBeNull();
    expect(() => preferencesStorage.set('preferences.theme', 'dark')).not.toThrow();
  });

  it('does nothing during static rendering, where window does not exist', () => {
    Object.defineProperty(globalThis, 'window', { configurable: true, value: undefined });
    expect(preferencesStorage.get('preferences.theme')).toBeNull();
    expect(() => preferencesStorage.set('preferences.theme', 'dark')).not.toThrow();
  });
});
