import { Text as RNText, type TextProps } from 'react-native';

import { cn } from '@/shared/lib/cn';

type Variant = 'title' | 'body' | 'muted';

const variants: Record<Variant, string> = {
  title: 'text-2xl font-bold text-gray-900 dark:text-white',
  body: 'text-base text-gray-900 dark:text-gray-100',
  muted: 'text-sm text-muted dark:text-muted-dark',
};

export function Text({ variant = 'body', className, ...props }: TextProps & { variant?: Variant }) {
  return <RNText className={cn(variants[variant], className)} {...props} />;
}
