import { colorScheme } from 'nativewind';

import { preferencesStorage } from '@/shared/lib/preferences-storage';

import { useThemeStore } from '../theme-store';

const THEME_KEY = 'preferences.theme';

beforeEach(() => {
  useThemeStore.getState().setPreference('system');
});

describe('theme store', () => {
  it('saves the preference and restores it on the next launch', () => {
    useThemeStore.getState().setPreference('dark');
    expect(preferencesStorage.get(THEME_KEY)).toBe('dark');

    useThemeStore.setState({ preference: 'system' });
    colorScheme.set('light');
    useThemeStore.getState().restore();

    expect(useThemeStore.getState().preference).toBe('dark');
    expect(colorScheme.get()).toBe('dark');
  });

  it('falls back to the system theme when the saved value is invalid', () => {
    preferencesStorage.set(THEME_KEY, 'purple');
    useThemeStore.setState({ preference: 'dark' });
    useThemeStore.getState().restore();
    expect(useThemeStore.getState().preference).toBe('system');
  });
});
