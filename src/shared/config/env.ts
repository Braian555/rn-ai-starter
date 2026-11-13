/** Central place for runtime configuration. Public vars must be prefixed with EXPO_PUBLIC_. */
export const env = {
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? 'https://api.example.com',
} as const;
