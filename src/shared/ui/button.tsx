import { ActivityIndicator, Pressable, type PressableProps } from 'react-native';

import { cn } from '@/shared/lib/cn';
import colors from '@/shared/theme/colors';
import { useThemeColor } from '@/shared/theme/use-theme-color';

import { Text } from './text';

type ButtonProps = Omit<PressableProps, 'children'> & {
  title: string;
  loading?: boolean;
  variant?: 'primary' | 'secondary';
};

export function Button({
  title,
  loading = false,
  variant = 'primary',
  disabled,
  className,
  ...props
}: ButtonProps) {
  const contentColor = useThemeColor(colors.content);
  const isPrimary = variant === 'primary';
  const isDisabled = Boolean(disabled) || loading;
  return (
    // `aria-*` instead of `accessibilityState`: React Native maps it to the native state, and
    // react-native-web only understands `aria-*`.
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      aria-disabled={isDisabled}
      aria-busy={loading}
      disabled={isDisabled}
      className={cn(
        'h-12 items-center justify-center rounded px-4 active:opacity-80',
        isPrimary ? 'bg-primary' : 'bg-secondary dark:bg-secondary-dark',
        isDisabled && 'opacity-50',
        className,
      )}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={isPrimary ? colors.primary.contrast : contentColor} />
      ) : (
        <Text className="font-semibold" tone={isPrimary ? 'onPrimary' : 'default'}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}
