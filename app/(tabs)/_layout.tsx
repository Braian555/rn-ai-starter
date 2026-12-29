import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';

import colors from '@/shared/theme/colors';
import { useThemeColor } from '@/shared/theme/use-theme-color';

export default function TabsLayout() {
  const { t } = useTranslation();
  const activeColor = useThemeColor(colors.tint);
  const inactiveColor = useThemeColor(colors.muted);
  const backgroundColor = useThemeColor(colors.surface);
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: activeColor,
        tabBarInactiveTintColor: inactiveColor,
        tabBarStyle: { backgroundColor },
      }}
    >
      <Tabs.Screen name="index" options={{ title: t('home.title') }} />
      <Tabs.Screen name="posts" options={{ title: t('posts.title') }} />
      <Tabs.Screen
        name="settings"
        options={{ title: t('settings.title'), tabBarButtonTestID: 'tab-settings' }}
      />
    </Tabs>
  );
}
