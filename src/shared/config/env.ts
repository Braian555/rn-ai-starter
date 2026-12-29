import { z } from 'zod';

const createEnvSchema = (allowHttp: boolean) =>
  z.object({
    EXPO_PUBLIC_API_URL: z
      .url({
        protocol: allowHttp ? /^https?$/ : /^https$/,
        error: allowHttp ? 'must be an http(s) URL' : 'must be an https URL',
      })
      .default('https://api.example.com'),
  });

/** Validates the raw variables. Plain http is only accepted in development (local backends). */
export function parseEnv(raw: Record<string, string | undefined>, allowHttp = __DEV__) {
  const result = createEnvSchema(allowHttp).safeParse(raw);
  if (!result.success) {
    const issues = result.error.issues.map((i) => `- ${i.path.join('.')}: ${i.message}`);
    throw new Error(`Invalid environment variables (check .env):\n${issues.join('\n')}`);
  }
  return { apiUrl: result.data.EXPO_PUBLIC_API_URL };
}

/**
 * Central place for runtime configuration. Public vars must be prefixed with EXPO_PUBLIC_.
 * Read each one as `process.env.EXPO_PUBLIC_NAME`: Expo only inlines static references.
 */
export const env = parseEnv({ EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL });
