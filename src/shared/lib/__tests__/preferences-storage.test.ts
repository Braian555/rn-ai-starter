import * as SecureStore from 'expo-secure-store';

import { preferencesStorage } from '../preferences-storage';

describe('preferencesStorage (native)', () => {
  it('reads back what it saved', () => {
    expect(preferencesStorage.get('preferences.missing')).toBeNull();
    preferencesStorage.set('preferences.test', 'v');
    expect(preferencesStorage.get('preferences.test')).toBe('v');
  });

  it('uses its own keychain service, apart from the auth tokens', () => {
    const options = { keychainService: 'preferences' };
    preferencesStorage.set('preferences.test', 'v');
    preferencesStorage.get('preferences.test');
    expect(SecureStore.setItem).toHaveBeenLastCalledWith('preferences.test', 'v', options);
    expect(SecureStore.getItem).toHaveBeenLastCalledWith('preferences.test', options);
  });

  it('does not throw when the keychain is unavailable', () => {
    const fail = () => {
      throw new Error('keychain unavailable');
    };
    jest.mocked(SecureStore.getItem).mockImplementationOnce(fail);
    jest.mocked(SecureStore.setItem).mockImplementationOnce(fail);
    expect(preferencesStorage.get('preferences.test')).toBeNull();
    expect(() => preferencesStorage.set('preferences.test', 'v')).not.toThrow();
  });
});
