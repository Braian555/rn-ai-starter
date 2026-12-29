import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import { useTranslation } from 'react-i18next';
import type { ColorValue } from 'react-native';

import colors from '@/shared/theme/colors';
import { useThemeColor } from '@/shared/theme/use-theme-color';

type TabIconProps = {
  name: 'home' | 'document-text' | 'settings';
  focused: boolean;
  color: ColorValue;
  size: number;
};

/** Filled when the tab is active, so the state does not depend on color alone. */
function TabIcon({ name, focused, color, size }: TabIconProps) {
  return (
    <Ionicons aria-hidden name={focused ? name : `${name}-outline`} size={size} style={{ color }} />
  );
}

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
      <Tabs.Screen
        name="index"
        options={{
          title: t('home.title'),
          tabBarIcon: (props) => <TabIcon name="home" {...props} />,
        }}
      />
      <Tabs.Screen
        name="posts"
        options={{
          title: t('posts.title'),
          tabBarIcon: (props) => <TabIcon name="document-text" {...props} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t('settings.title'),
          tabBarButtonTestID: 'tab-settings',
          tabBarIcon: (props) => <TabIcon name="settings" {...props} />,
        }}
      />
    </Tabs>
  );
}
