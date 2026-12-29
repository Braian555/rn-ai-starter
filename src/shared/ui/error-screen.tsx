import type { ErrorBoundaryProps } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { Button } from './button';
import { Screen } from './screen';
import { Text } from './text';

/**
 * Fallback for Expo Router's `ErrorBoundary` route export. It does not show the error message,
 * which is not localized and may contain internal details.
 */
export function ErrorScreen({ retry }: ErrorBoundaryProps) {
  const { t } = useTranslation();
  return (
    <Screen className="justify-center">
      <Text variant="title" accessibilityRole="header">
        {t('common.error.title')}
      </Text>
      <Text variant="muted">{t('common.error.body')}</Text>
      <Button title={t('common.error.retry')} onPress={() => void retry()} />
    </Screen>
  );
}
