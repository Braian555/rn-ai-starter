import { render, screen } from '@testing-library/react-native';

import '@/shared/i18n';

import { useAuthStore } from '@/features/auth';

import { WelcomeCard } from '../components/welcome-card';

describe('WelcomeCard', () => {
  it('greets the signed-in user', async () => {
    useAuthStore.setState({
      status: 'authenticated',
      token: 't',
      user: { id: '1', email: 'a@b.co', name: 'Ada' },
    });
    await render(<WelcomeCard />);
    expect(screen.getByText('Hello, Ada!')).toBeTruthy();
  });
});
