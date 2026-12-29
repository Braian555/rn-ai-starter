import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Text } from '@/shared/ui';

type ShowcaseSectionProps = { title: string; children: ReactNode };

export function ShowcaseSection({ title, children }: ShowcaseSectionProps) {
  return (
    <View className="gap-3">
      <Text className="font-semibold" accessibilityRole="header" aria-level={2}>
        {title}
      </Text>
      {children}
    </View>
  );
}
