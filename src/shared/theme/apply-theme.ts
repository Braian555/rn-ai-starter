import { colorScheme } from 'nativewind';

import type { ThemePreference } from './theme-store';

export function applyTheme(preference: ThemePreference): void {
  colorScheme.set(preference);
}
