import { act, fireEvent, render, screen } from '@testing-library/react-native';

import '@/shared/i18n';
import colors from '@/shared/theme/colors';
import { useThemeStore } from '@/shared/theme/theme-store';

import { ShowcaseScreen } from '../components/showcase-screen';

beforeEach(async () => {
  await act(() => useThemeStore.getState().setPreference('light'));
});

describe('ShowcaseScreen', () => {
  it('shows a section for each component and every color token', async () => {
    await render(<ShowcaseScreen />);
    for (const name of ['Theme', 'Colors', 'Text', 'Button', 'Text field', 'Card']) {
      expect(screen.getByRole('header', { name })).toBeOnTheScreen();
    }
    for (const token of Object.keys(colors)) {
      expect(screen.getByText(token)).toBeOnTheScreen();
    }
  });

  it('shows the disabled, loading and error states', async () => {
    await render(<ShowcaseScreen />);
    expect(screen.getByRole('button', { name: 'Disabled' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Loading' })).toBeBusy();
    expect(screen.getByRole('alert')).toHaveTextContent('Enter your name');
  });

  it('switches between the light and dark themes', async () => {
    await render(<ShowcaseScreen />);
    await fireEvent.press(screen.getByRole('button', { name: 'Use dark theme' }));
    expect(useThemeStore.getState().preference).toBe('dark');

    await fireEvent.press(screen.getByRole('button', { name: 'Use light theme' }));
    expect(useThemeStore.getState().preference).toBe('light');
  });
});
