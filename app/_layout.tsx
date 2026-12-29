import '@/shared/theme/global.css';

import { QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { useAuthStore } from '@/features/auth';
import { restoreLanguage } from '@/shared/i18n';
import { queryClient } from '@/shared/lib/query-client';
import { useThemeStore } from '@/shared/theme/theme-store';
import { useTheme } from '@/shared/theme/use-theme';

// Expo Router renders this when the layout or any screen below it throws.
export { ErrorScreen as ErrorBoundary } from '@/shared/ui';

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const status = useAuthStore((s) => s.status);
  const restore = useAuthStore((s) => s.restore);
  const restoreTheme = useThemeStore((s) => s.restore);
  const { isDark } = useTheme();

  // Runs while the splash screen is still up, so the saved theme and language never flash.
  useEffect(() => {
    restoreTheme();
    restoreLanguage();
  }, [restoreTheme]);

  useEffect(() => {
    void restore();
  }, [restore]);

  useEffect(() => {
    if (status !== 'loading') void SplashScreen.hideAsync();
  }, [status]);

  if (status === 'loading') return null;

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <StatusBar style={isDark ? 'light' : 'dark'} />
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={status === 'authenticated'}>
            <Stack.Screen name="(tabs)" />
          </Stack.Protected>
          <Stack.Protected guard={status === 'unauthenticated'}>
            <Stack.Screen name="(auth)" />
          </Stack.Protected>
          {/* Public. Keep it last: a blocked route redirects to the first available screen. */}
          <Stack.Screen name="showcase" />
        </Stack>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
