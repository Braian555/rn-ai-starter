import { useTranslation } from 'react-i18next';

import { useAuthStore } from '@/features/auth';
import { Card, Text } from '@/shared/ui';

export function WelcomeCard() {
  const { t } = useTranslation();
  const name = useAuthStore((s) => s.user?.name ?? '');
  return (
    <Card testID="home-welcome" className="gap-1">
      <Text variant="title">{t('home.greeting', { name })}</Text>
      <Text variant="muted">{t('home.body')}</Text>
    </Card>
  );
}
