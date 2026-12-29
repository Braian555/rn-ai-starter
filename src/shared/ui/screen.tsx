import { View, type ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { cn } from '@/shared/lib/cn';

type ScreenProps = ViewProps & {
  /** For full-width scroll views, which must center their own content with `max-w-2xl`. */
  fullWidth?: boolean;
};

/** Centers its content in a readable column on tablets and desktop. */
export function Screen({ className, children, fullWidth = false, ...props }: ScreenProps) {
  return (
    <SafeAreaView
      className="flex-1 bg-surface dark:bg-surface-dark"
      edges={['top', 'left', 'right']}
    >
      <View
        className={cn('w-full flex-1 gap-4 p-6', !fullWidth && 'mx-auto max-w-2xl', className)}
        {...props}
      >
        {children}
      </View>
    </SafeAreaView>
  );
}
