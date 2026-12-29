import { View, type ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { cn } from '@/shared/lib/cn';

export function Screen({ className, children, ...props }: ViewProps) {
  return (
    <SafeAreaView
      className="flex-1 bg-surface dark:bg-surface-dark"
      edges={['top', 'left', 'right']}
    >
      <View className={cn('flex-1 gap-4 p-6', className)} {...props}>
        {children}
      </View>
    </SafeAreaView>
  );
}
