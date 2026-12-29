import * as SecureStore from 'expo-secure-store';

import { secureStorage } from '../secure-storage.web';

describe('secureStorage (web)', () => {
  const setItem = jest.fn();
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');

  beforeEach(() => {
    setItem.mockReset();
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: { setItem } });
  });

  afterEach(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original);
    else Reflect.deleteProperty(globalThis, 'localStorage');
  });

  it('stores, reads and removes values', async () => {
    await expect(secureStorage.get('k')).resolves.toBeNull();
    await secureStorage.set('k', 'v');
    await expect(secureStorage.get('k')).resolves.toBe('v');
    await secureStorage.remove('k');
    await expect(secureStorage.get('k')).resolves.toBeNull();
  });

  it('keeps values in memory only', async () => {
    await secureStorage.set('auth.token', 'secret');
    expect(setItem).not.toHaveBeenCalled();
    expect(SecureStore.setItemAsync).not.toHaveBeenCalled();
    await secureStorage.remove('auth.token');
  });
});
