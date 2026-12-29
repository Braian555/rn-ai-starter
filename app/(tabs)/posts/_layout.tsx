import { Stack } from 'expo-router';

// Keeps the list below the detail when a deep link opens `/posts/1` directly.
export const unstable_settings = { initialRouteName: 'index' };

export default function PostsLayout() {
  return <Stack screenOptions={{ headerShown: false }} />;
}
