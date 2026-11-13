import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

import { useTheme } from '@/shared/theme/use-theme';

export default function TabsLayout() {
  const { t } = useTranslation();
  const { isDark } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#208AEF',
        tabBarStyle: { backgroundColor: isDark ? '#111827' : '#FFFFFF' },
      }}
    >
      <Tabs.Screen name="index" options={{ title: t('home.title') }} />
      <Tabs.Screen name="settings" options={{ title: t('settings.title') }} />
    </Tabs>
  );
}
