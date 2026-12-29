import type { ConfigContext, ExpoConfig } from 'expo/config';

/** Subpath of the web demo, e.g. `/rn-ai-starter`. Only `.github/workflows/pages.yml` sets it. */
const baseUrl = process.env.PAGES_BASE_URL;

/**
 * `app.json` stays the source of the values. Keep this a function that returns all of them:
 * otherwise `eas init` cannot write the project ID to `app.json`.
 */
export default ({ config }: ConfigContext): Partial<ExpoConfig> => ({
  ...config,
  experiments: { ...config.experiments, ...(baseUrl ? { baseUrl } : {}) },
  extra: { ...config.extra },
});
