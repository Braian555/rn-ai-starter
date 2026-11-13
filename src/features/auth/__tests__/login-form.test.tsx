import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen } from '@testing-library/react-native';

import '@/shared/i18n';

import { LoginForm } from '../components/login-form';

function renderForm() {
  const client = new QueryClient({ defaultOptions: { mutations: { retry: false } } });
  return render(
    <QueryClientProvider client={client}>
      <LoginForm />
    </QueryClientProvider>,
  );
}

describe('LoginForm', () => {
  it('shows validation errors for invalid input', async () => {
    await renderForm();
    await fireEvent.changeText(screen.getByTestId('login-email'), 'nope');
    await fireEvent.changeText(screen.getByTestId('login-password'), '123');
    await fireEvent.press(screen.getByTestId('login-submit'));

    expect(await screen.findByText('Enter a valid email')).toBeTruthy();
    expect(await screen.findByText('Password must be at least 6 characters')).toBeTruthy();
  });
});
