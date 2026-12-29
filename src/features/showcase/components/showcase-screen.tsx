import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';

import { useTheme } from '@/shared/theme/use-theme';
import { Button, Card, Screen, Text, TextField } from '@/shared/ui';

import { ColorSwatches } from './color-swatches';
import { ShowcaseSection } from './showcase-section';

/** Public gallery of `@/shared/ui`. It renders the real components, so it cannot drift from them. */
export function ShowcaseScreen() {
  const { t } = useTranslation();
  const { isDark, setPreference } = useTheme();
  const [name, setName] = useState('');
  return (
    <Screen fullWidth>
      <ScrollView
        className="flex-1"
        contentContainerClassName="mx-auto w-full max-w-2xl gap-8 pb-6"
      >
        <View className="gap-1">
          <Text variant="title" accessibilityRole="header">
            {t('showcase.title')}
          </Text>
          <Text variant="muted">{t('showcase.subtitle')}</Text>
        </View>

        <ShowcaseSection title={t('showcase.theme.title')}>
          <Button
            variant="secondary"
            title={t(isDark ? 'showcase.theme.useLight' : 'showcase.theme.useDark')}
            onPress={() => setPreference(isDark ? 'light' : 'dark')}
          />
        </ShowcaseSection>

        <ShowcaseSection title={t('showcase.colors.title')}>
          <ColorSwatches />
        </ShowcaseSection>

        <ShowcaseSection title={t('showcase.text.title')}>
          <Text variant="title">{t('showcase.text.heading')}</Text>
          <Text>{t('showcase.text.body')}</Text>
          <Text variant="muted">{t('showcase.text.muted')}</Text>
          <Text tone="danger">{t('showcase.text.danger')}</Text>
        </ShowcaseSection>

        <ShowcaseSection title={t('showcase.button.title')}>
          <Button title={t('showcase.button.primary')} />
          <Button variant="secondary" title={t('showcase.button.secondary')} />
          <Button disabled title={t('showcase.button.disabled')} />
          <Button loading title={t('showcase.button.loading')} />
        </ShowcaseSection>

        <ShowcaseSection title={t('showcase.textField.title')}>
          <TextField
            label={t('showcase.textField.label')}
            placeholder={t('showcase.textField.placeholder')}
            value={name}
            onChangeText={setName}
          />
          <TextField
            label={t('showcase.textField.invalidLabel')}
            error={t('showcase.textField.error')}
          />
        </ShowcaseSection>

        <ShowcaseSection title={t('showcase.card.title')}>
          <Card className="gap-1">
            <Text variant="title">{t('showcase.card.heading')}</Text>
            <Text variant="muted">{t('showcase.card.body')}</Text>
          </Card>
        </ShowcaseSection>
      </ScrollView>
    </Screen>
  );
}
