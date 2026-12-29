import { fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import '@/shared/i18n';

import { NotFoundScreen } from '../not-found-screen';
import { Text } from '../text';

function openUnknownUrl() {
  return renderRouter(
    {
      index: () => <Text>Home route</Text>,
      showcase: () => <Text>Showcase route</Text>,
      '+not-found': () => <NotFoundScreen homeHref="/" />,
    },
    { initialUrl: '/does-not-exist' },
  );
}

describe('NotFoundScreen', () => {
  it('shows a localized message for an unmatched URL', async () => {
    await openUnknownUrl();
    expect(screen.getByRole('header', { name: 'Page not found' })).toBeOnTheScreen();
  });

  it.each([
    ['Go to the app', '/', 'Home route'],
    ['See the design system', '/showcase', 'Showcase route'],
  ])('leaves through "%s"', async (name, pathname, content) => {
    await openUnknownUrl();
    await fireEvent.press(screen.getByRole('link', { name }));
    expect(screen).toHavePathname(pathname);
    expect(await screen.findByText(content)).toBeOnTheScreen();
  });
});
