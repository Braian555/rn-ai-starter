import { useTranslation } from 'react-i18next';

import { useAuthStore } from '@/features/auth';
import { LanguageSwitcher, ThemeSwitcher } from '@/features/settings';
import { Button, Screen, Text } from '@/shared/ui';

export default function SettingsScreen() {
  const { t } = useTranslation();
  const signOut = useAuthStore((s) => s.signOut);
  return (
    <Screen>
      <Text variant="title">{t('settings.title')}</Text>
      <ThemeSwitcher />
      <LanguageSwitcher />
      <Button
        testID="settings-sign-out"
        variant="secondary"
        title={t('settings.signOut')}
        onPress={() => void signOut()}
      />
    </Screen>
  );
}
