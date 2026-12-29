import { colorScheme } from 'nativewind';

import type { applyTheme as nativeApplyTheme } from './apply-theme';

let stopFollowingSystem: (() => void) | undefined;

/**
 * On web, NativeWind's `system` removes the `dark` class even when the OS is dark, while
 * `useColorScheme` still reports dark. Resolving the OS scheme here keeps both in sync.
 */
export const applyTheme: typeof nativeApplyTheme = (preference) => {
  stopFollowingSystem?.();
  stopFollowingSystem = undefined;

  if (preference !== 'system') {
    colorScheme.set(preference);
    return;
  }

  const query = window.matchMedia('(prefers-color-scheme: dark)');
  const sync = () => colorScheme.set(query.matches ? 'dark' : 'light');
  query.addEventListener('change', sync);
  stopFollowingSystem = () => query.removeEventListener('change', sync);
  sync();
};
