import { useTranslation } from 'react-i18next';
import { ActivityIndicator } from 'react-native';

import colors from '@/shared/theme/colors';
import { useThemeColor } from '@/shared/theme/use-theme-color';

export function PostsLoading() {
  const { t } = useTranslation();
  const color = useThemeColor(colors.tint);
  return (
    <ActivityIndicator
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={t('common.loading')}
      color={color}
    />
  );
}
