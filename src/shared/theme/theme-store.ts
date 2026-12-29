import { z } from 'zod';
import { create } from 'zustand';

import { preferencesStorage } from '@/shared/lib/preferences-storage';

import { applyTheme } from './apply-theme';

const THEME_KEY = 'preferences.theme';

const themePreferenceSchema = z.enum(['system', 'light', 'dark']);

export type ThemePreference = z.infer<typeof themePreferenceSchema>;

type ThemeState = {
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
  /** Applies the saved preference. Call it after mount, so web matches the static HTML. */
  restore: () => void;
};

export const useThemeStore = create<ThemeState>((set) => ({
  preference: 'system',
  setPreference: (preference) => {
    applyTheme(preference);
    set({ preference });
    preferencesStorage.set(THEME_KEY, preference);
  },
  restore: () => {
    const stored = themePreferenceSchema.safeParse(preferencesStorage.get(THEME_KEY));
    const preference = stored.success ? stored.data : 'system';
    applyTheme(preference);
    set({ preference });
  },
}));
