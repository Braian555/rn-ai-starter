import { act, fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { useAuthStore } from '../store/auth-store';

jest.mock('@/shared/theme/global.css', () => ({}));

/** Opens an unknown URL in the real `app/` routes, so the auth guards are exercised too. */
async function openUnknownUrl() {
  await renderRouter('app', { initialUrl: '/does-not-exist' });
  await screen.findByRole('header', { name: 'Page not found' });
}

afterEach(() => act(() => useAuthStore.getState().signOut()));

describe('Not found route', () => {
  it('leads to the login screen when signed out', async () => {
    await openUnknownUrl();
    await fireEvent.press(screen.getByRole('link', { name: 'Go to the app' }));
    expect(await screen.findByTestId('login-email')).toBeOnTheScreen();
  });

  it('leads to the home screen when signed in', async () => {
    await openUnknownUrl();
    await act(() =>
      useAuthStore.getState().signIn({
        token: 'token',
        user: { id: '1', email: 'demo@example.com', name: 'Demo' },
      }),
    );
    await fireEvent.press(screen.getByRole('link', { name: 'Go to the app' }));
    expect(await screen.findByTestId('home-welcome')).toBeOnTheScreen();
  });
});
