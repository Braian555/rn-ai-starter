import { View } from 'react-native';

import type colors from '@/shared/theme/colors';
import { Text } from '@/shared/ui';

/** Full class names, because Tailwind cannot see generated ones. A missing token is a type error. */
const swatches: Record<keyof typeof colors, string> = {
  primary: 'bg-primary',
  tint: 'bg-tint dark:bg-tint-dark',
  secondary: 'bg-secondary dark:bg-secondary-dark',
  surface: 'bg-surface dark:bg-surface-dark',
  card: 'bg-card dark:bg-card-dark',
  content: 'bg-content dark:bg-content-dark',
  muted: 'bg-muted dark:bg-muted-dark',
  danger: 'bg-danger dark:bg-danger-dark',
  border: 'bg-border dark:bg-border-dark',
};

export function ColorSwatches() {
  return (
    <View className="flex-row flex-wrap gap-3">
      {Object.entries(swatches).map(([token, color]) => (
        <View key={token} className="w-20 gap-1">
          <View className={`h-12 rounded border border-border dark:border-border-dark ${color}`} />
          <Text variant="muted">{token}</Text>
        </View>
      ))}
    </View>
  );
}
