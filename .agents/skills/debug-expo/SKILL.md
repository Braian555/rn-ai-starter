---
name: debug-expo
description: Diagnose and fix Expo and React Native problems such as Metro cache issues, red screens, native module errors, dependency mismatches, type errors and failing builds. Use when the app will not start, crashes, or behaves unexpectedly.
---

# Debug Expo

## Steps
1. Reproduce and capture the exact error (Metro output, red screen, device logs). Identify the layer: JS, Metro/bundler, native, or config.
2. Quick health checks:
   - `npx expo-doctor` — project/dependency problems
   - `npx expo install --check` — SDK-incompatible package versions (fix with `npx expo install --fix`)
   - `npm run typecheck` and `npm run lint`
3. Clear caches: `npx expo start --clear`. Still stuck: delete `node_modules` and reinstall; for native, `npx expo prebuild --clean`.
4. Common causes:
   - "Unable to resolve module": missing dependency, wrong `@/` alias (check `tsconfig.json` and `babel`/`metro` config), case-sensitive path.
   - NativeWind classes not applying: check `tailwind.config`, `global.css` import in the root layout, Metro config wrapper.
   - Native module not found in Expo Go: needs a development build (`eas build --profile development`).
   - Hooks/Query errors: missing `QueryClientProvider` or i18n provider in the root layout.
   - Route not found: file naming/group in `app/`, check typed routes.
5. Fix the root cause, not the symptom. Add a regression test when the bug is in JS logic.
6. Run `npm run check`.

## Rules
- Don't bump Expo SDK or React Native versions as a "fix" unless asked.
- Don't disable lint/type rules to silence errors.
