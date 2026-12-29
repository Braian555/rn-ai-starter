import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { Button, Text } from '@/shared/ui';
import { useTheme } from '@/shared/theme/use-theme';
import type { ThemePreference } from '@/shared/theme/theme-store';

const options: ThemePreference[] = ['system', 'light', 'dark'];

export function ThemeSwitcher() {
  const { t } = useTranslation();
  const { preference, setPreference } = useTheme();
  return (
    <View className="gap-2">
      <Text variant="muted">{t('settings.theme')}</Text>
      <View className="flex-row gap-2">
        {options.map((option) => (
          <Button
            key={option}
            className="flex-1"
            variant={preference === option ? 'primary' : 'secondary'}
            aria-selected={preference === option}
            title={t(`settings.themes.${option}`)}
            onPress={() => setPreference(option)}
          />
        ))}
      </View>
    </View>
  );
}
