import { View, type ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { cn } from '@/shared/lib/cn';

export function Screen({ className, children, ...props }: ViewProps) {
  return (
    <SafeAreaView className="flex-1 bg-white dark:bg-gray-900" edges={['top', 'left', 'right']}>
      <View className={cn('flex-1 gap-4 p-6', className)} {...props}>
        {children}
      </View>
    </SafeAreaView>
  );
}
