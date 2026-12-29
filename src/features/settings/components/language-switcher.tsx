import { View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { setLanguage, SUPPORTED_LANGUAGES } from '@/shared/i18n';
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
            aria-selected={i18n.language === lang}
            title={lang.toUpperCase()}
            onPress={() => setLanguage(lang)}
          />
        ))}
      </View>
    </View>
  );
}
