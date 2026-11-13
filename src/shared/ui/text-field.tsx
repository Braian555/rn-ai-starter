import { TextInput, View, type TextInputProps } from 'react-native';

import { Text } from './text';

type TextFieldProps = TextInputProps & { label: string; error?: string };

export function TextField({ label, error, ...props }: TextFieldProps) {
  return (
    <View className="gap-1">
      <Text variant="muted">{label}</Text>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor="#9CA3AF"
        className="h-12 rounded-xl border border-gray-300 px-4 text-base text-gray-900 dark:border-gray-600 dark:text-white"
        {...props}
      />
      {error ? <Text className="text-sm text-red-500">{error}</Text> : null}
    </View>
  );
}
