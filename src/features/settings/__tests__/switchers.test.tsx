import { fireEvent, render, screen } from '@testing-library/react-native';

import i18n from '@/shared/i18n';
import { useThemeStore } from '@/shared/theme/theme-store';

import { LanguageSwitcher } from '../components/language-switcher';
import { ThemeSwitcher } from '../components/theme-switcher';

describe('settings switchers', () => {
  it('changes the theme preference', async () => {
    await render(<ThemeSwitcher />);
    await fireEvent.press(screen.getByText('Dark'));
    expect(useThemeStore.getState().preference).toBe('dark');
    expect(screen.getByRole('button', { name: 'Dark' })).toBeSelected();
    expect(screen.getByRole('button', { name: 'Light' })).not.toBeSelected();
  });

  it('changes the language', async () => {
    await render(<LanguageSwitcher />);
    await fireEvent.press(screen.getByText('PT'));
    expect(i18n.language).toBe('pt');
    await i18n.changeLanguage('en');
  });
});
