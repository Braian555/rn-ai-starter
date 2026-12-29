import { useId, type ComponentRef, type Ref } from 'react';
import { TextInput, View, type TextInputProps } from 'react-native';

import { cn } from '@/shared/lib/cn';
import colors from '@/shared/theme/colors';
import { useThemeColor } from '@/shared/theme/use-theme-color';

import { ErrorText } from './error-text';
import { Text } from './text';

type TextFieldProps = TextInputProps & {
  label: string;
  error?: string;
  ref?: Ref<ComponentRef<typeof TextInput>>;
};

export function TextField({
  label,
  error,
  className,
  accessibilityHint,
  ...props
}: TextFieldProps) {
  const errorId = useId();
  const placeholderColor = useThemeColor(colors.muted);
  return (
    <View className="gap-1">
      <Text variant="muted">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        // Native reads the error as the hint; web links it through `aria-describedby`.
        accessibilityHint={error ?? accessibilityHint}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        placeholderTextColor={placeholderColor}
        className={cn(
          'h-12 rounded border px-4 text-base text-content dark:text-content-dark',
          error ? 'border-danger dark:border-danger-dark' : 'border-border dark:border-border-dark',
          className,
        )}
        {...props}
      />
      {error ? <ErrorText id={errorId}>{error}</ErrorText> : null}
    </View>
  );
}
