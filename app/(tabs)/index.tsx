import { useTranslation } from 'react-i18next';

import { WelcomeCard } from '@/features/home';
import { Screen, Text } from '@/shared/ui';

export default function HomeScreen() {
  const { t } = useTranslation();
  return (
    <Screen>
      <Text variant="title">{t('home.title')}</Text>
      <WelcomeCard />
    </Screen>
  );
}
