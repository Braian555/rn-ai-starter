import { View, type ViewProps } from 'react-native';

import { cn } from '@/shared/lib/cn';

export function Card({ className, ...props }: ViewProps) {
  return <View className={cn('rounded bg-card p-5 dark:bg-card-dark', className)} {...props} />;
}
