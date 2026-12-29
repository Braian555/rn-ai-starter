# Observability: Sentry and analytics

Not included in the template (no extra dependencies). Follow this guide when you need crash reporting or product analytics.

## Privacy rules

- Never send tokens, passwords or PII to any service. Scrub in `beforeSend`.
- Keys such as a Sentry DSN are public (`EXPO_PUBLIC_*`); read them only through `src/shared/config/env.ts`.
- Respect user consent; gate analytics behind a setting (a Zustand slice in `settings`).

## Sentry (crash reporting)

1. Install: `npx expo install @sentry/react-native` and add its config plugin in `app.json` (`@sentry/react-native/expo`). This requires a development build (not Expo Go).
2. In `src/shared/config/env.ts`, add `EXPO_PUBLIC_SENTRY_DSN` to the zod schema and to the `parseEnv` call, and return it as `sentryDsn`.
3. Create `src/shared/lib/monitoring.ts` that calls `Sentry.init({ dsn, enabled: !__DEV__, beforeSend })` and exports `captureError`.
4. Initialize it at the top of `app/_layout.tsx`, and wrap the root export with `Sentry.wrap(RootLayout)`.
5. Upload source maps via EAS: set `SENTRY_AUTH_TOKEN` as an EAS secret, never in the repo (see [deployment](deployment.md)).
6. Report unexpected errors from `QueryCache`/`MutationCache` `onError` in `src/shared/lib/query-client.ts`.

## Analytics

Hide the vendor behind a tiny interface so features never import the SDK:

```ts
// src/shared/lib/analytics.ts
export type AnalyticsEvent = { name: string; props?: Record<string, string | number | boolean> };
export const analytics = { track: (event: AnalyticsEvent) => { /* vendor call */ } };
```

- Use verb-noun event names (`login_succeeded`) and no PII in properties.
- Validate event names with a zod enum or a typed union.
- In tests, mock `@/shared/lib/analytics`.
