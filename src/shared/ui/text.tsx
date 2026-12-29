import { Text as RNText, type TextProps as RNTextProps } from 'react-native';

import { cn } from '@/shared/lib/cn';

type Variant = 'title' | 'body' | 'muted';
type Tone = 'default' | 'muted' | 'danger' | 'onPrimary';

const variants: Record<Variant, string> = {
  title: 'text-2xl font-bold',
  body: 'text-base',
  muted: 'text-sm',
};

const tones: Record<Tone, string> = {
  default: 'text-content dark:text-content-dark',
  muted: 'text-muted dark:text-muted-dark',
  danger: 'text-danger dark:text-danger-dark',
  onPrimary: 'text-primary-contrast',
};

/** Set the color with `tone`: a color in `className` would compete with the tone's own class. */
type TextProps = RNTextProps & { variant?: Variant; tone?: Tone };

export function Text({
  variant = 'body',
  tone = variant === 'muted' ? 'muted' : 'default',
  className,
  ...props
}: TextProps) {
  return <RNText className={cn(variants[variant], tones[tone], className)} {...props} />;
}
