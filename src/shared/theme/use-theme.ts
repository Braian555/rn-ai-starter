import { useColorScheme } from 'nativewind';

import { useThemeStore } from './theme-store';

export function useTheme() {
  const { colorScheme } = useColorScheme();
  const preference = useThemeStore((s) => s.preference);
  const setPreference = useThemeStore((s) => s.setPreference);
  return {
    scheme: colorScheme ?? 'light',
    isDark: colorScheme === 'dark',
    preference,
    setPreference,
  };
}
