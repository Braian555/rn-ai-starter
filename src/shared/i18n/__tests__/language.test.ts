import { preferencesStorage } from '@/shared/lib/preferences-storage';

import i18n, { restoreLanguage, setLanguage } from '..';

const LANGUAGE_KEY = 'preferences.language';

beforeEach(async () => {
  await i18n.changeLanguage('en');
});

describe('language preference', () => {
  it('saves the language and restores it on the next launch', async () => {
    setLanguage('pt');
    expect(i18n.language).toBe('pt');
    expect(preferencesStorage.get(LANGUAGE_KEY)).toBe('pt');

    await i18n.changeLanguage('en');
    restoreLanguage();
    expect(i18n.language).toBe('pt');
  });

  it('keeps the device language when the saved value is not supported', () => {
    preferencesStorage.set(LANGUAGE_KEY, 'xx');
    restoreLanguage();
    expect(i18n.language).toBe('en');
  });
});
