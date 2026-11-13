import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { SUPPORTED_LANGUAGES } from '@/shared/i18n';
import { Button, Text } from '@/shared/ui';

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  return (
    <View className="gap-2">
      <Text variant="muted">{t('settings.language')}</Text>
      <View className="flex-row gap-2">
        {SUPPORTED_LANGUAGES.map((lang) => (
          <Button
            key={lang}
            className="flex-1"
            variant={i18n.language === lang ? 'primary' : 'secondary'}
            title={lang.toUpperCase()}
            onPress={() => void i18n.changeLanguage(lang)}
          />
        ))}
      </View>
    </View>
  );
}
