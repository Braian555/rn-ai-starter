import { getLocales } from 'expo-localization';
import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';
import { z } from 'zod';

import { preferencesStorage } from '@/shared/lib/preferences-storage';

import { en } from './locales/en';
import { pt } from './locales/pt';

export const SUPPORTED_LANGUAGES = ['en', 'pt'] as const;
export type Language = (typeof SUPPORTED_LANGUAGES)[number];

const LANGUAGE_KEY = 'preferences.language';
const languageSchema = z.enum(SUPPORTED_LANGUAGES);

const deviceLanguage = getLocales()[0]?.languageCode ?? 'en';

const i18n = createInstance();

void i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, pt: { translation: pt } },
  lng: SUPPORTED_LANGUAGES.includes(deviceLanguage as Language) ? deviceLanguage : 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  initAsync: false,
});

/** Changes the language and saves the choice. */
export function setLanguage(language: Language): void {
  void i18n.changeLanguage(language);
  preferencesStorage.set(LANGUAGE_KEY, language);
}

/** Applies the saved language, or keeps the device language when there is no valid one. */
export function restoreLanguage(): void {
  const stored = languageSchema.safeParse(preferencesStorage.get(LANGUAGE_KEY));
  if (stored.success) void i18n.changeLanguage(stored.data);
}

export default i18n;
