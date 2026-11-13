---
name: add-deep-link
description: Add deep links and universal/app links with Expo Router (scheme, typed routes, param validation, auth-gated targets, tests). Use when the user wants links that open specific screens.
---

# Add deep link

Expo Router already turns every file in `app/` into a URL. The app scheme is `rnaistarter` (`app.json` -> `scheme`); `expo-linking` is installed. No new dependency is needed.

## Steps
1. Add or confirm the route file in `app/` (see `new-screen`), e.g. `app/(tabs)/item/[id].tsx`. Keep it a thin wrapper around a feature screen.
2. Test the custom scheme: `npx uri-scheme open "rnaistarter://item/42" --ios` (or `--android`), or `xcrun simctl openurl booted rnaistarter://item/42`.
3. Validate params. Route params and link data are untrusted: parse `useLocalSearchParams()` with a zod schema in the feature (e.g. `z.object({ id: z.string().regex(/^\d+$/) })`) and render an error/not-found state when parsing fails.
4. Auth gating: links to protected screens while signed out are handled by `Stack.Protected` in `app/_layout.tsx`, which redirects to `(auth)`. If the user should land on the target after login, store a validated pending path in a Zustand slice and `router.replace` to it after sign-in. Allow only internal paths (starts with `/`, not `//`).
5. Universal/app links (https), optional:
   - `app.json`: `ios.associatedDomains: ["applinks:example.com"]`; `android.intentFilters` with `autoVerify: true`, `action: "VIEW"`, `data: [{ scheme: "https", host: "example.com", pathPrefix: "/item" }]`, `category: ["BROWSABLE", "DEFAULT"]`.
   - Host `apple-app-site-association` and `assetlinks.json` over HTTPS on your domain. HTTPS only.
   - Requires a new native build (not OTA).
6. Typed hrefs: with `typedRoutes` enabled, use `<Link href=...>` / `router.push` with typed values; build dynamic hrefs with `{ pathname, params }`.
7. Tests (`write-tests`): render the screen with valid and invalid params; for navigation, mock `expo-router`. Optionally add a Maestro flow using `openLink` in `.maestro/`.
8. Run `npm run check`.

## Rules
- Never trust link data: validate with zod before use or navigation.
- No tokens, passwords or PII in URLs.
- Do not hard-code domains; read them from `src/shared/config`.
