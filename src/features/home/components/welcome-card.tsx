import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { useAuthStore } from '@/features/auth';
import { Text } from '@/shared/ui';

export function WelcomeCard() {
  const { t } = useTranslation();
  const name = useAuthStore((s) => s.user?.name ?? '');
  return (
    <View className="gap-1 rounded-2xl bg-gray-100 p-5 dark:bg-gray-800">
      <Text variant="title">{t('home.greeting', { name })}</Text>
      <Text variant="muted">{t('home.body')}</Text>
    </View>
  );
}
