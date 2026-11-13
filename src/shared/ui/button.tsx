import { ActivityIndicator, Pressable, type PressableProps } from 'react-native';

import { cn } from '@/shared/lib/cn';

import { Text } from './text';

type ButtonProps = Omit<PressableProps, 'children'> & {
  title: string;
  loading?: boolean;
  variant?: 'primary' | 'secondary';
};

export function Button({
  title,
  loading,
  variant = 'primary',
  disabled,
  className,
  ...props
}: ButtonProps) {
  const isPrimary = variant === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled || loading}
      className={cn(
        'h-12 items-center justify-center rounded-xl px-4 active:opacity-80',
        isPrimary ? 'bg-primary' : 'bg-gray-200 dark:bg-gray-700',
        (disabled || loading) && 'opacity-50',
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text className={cn('font-semibold', isPrimary && 'text-white dark:text-white')}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}
