import { fireEvent, render, screen } from '@testing-library/react-native';

import '@/shared/i18n';

import { ErrorScreen } from '../error-screen';

describe('ErrorScreen', () => {
  it('shows a localized message without the error details, and retries', async () => {
    const retry = jest.fn(async () => undefined);
    await render(<ErrorScreen error={new Error('secret detail')} retry={retry} />);

    expect(screen.getByRole('header', { name: 'Something went wrong' })).toBeOnTheScreen();
    expect(screen.queryByText(/secret detail/)).toBeNull();

    await fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(retry).toHaveBeenCalledTimes(1);
  });
});
