import { useColorScheme } from 'nativewind';

type ThemeColor = { DEFAULT: string; dark: string };

/** Resolves a color token for props that cannot be styled with `className`. */
export function useThemeColor(color: ThemeColor): string {
  const { colorScheme } = useColorScheme();
  return colorScheme === 'dark' ? color.dark : color.DEFAULT;
}
