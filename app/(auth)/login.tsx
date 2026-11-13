import { useTranslation } from 'react-i18next';

import { LoginForm } from '@/features/auth';
import { Screen, Text } from '@/shared/ui';

export default function LoginScreen() {
  const { t } = useTranslation();
  return (
    <Screen className="justify-center">
      <Text variant="title">{t('auth.title')}</Text>
      <Text variant="muted">{t('auth.subtitle')}</Text>
      <LoginForm />
    </Screen>
  );
}
