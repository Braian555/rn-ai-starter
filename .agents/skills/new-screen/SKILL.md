---
description: Add a new screen and Expo Router route (tab, stack or auth) with loading, empty and error states, i18n and dark mode. Use when the user asks for a new page, screen or route.
name: new-screen
---

# New screen

## Steps
1. Decide which feature owns the screen. If none, create one with `new-feature`.
2. Create the screen component in `src/features/<feature>/components/<Name>Screen.tsx` (named export). It should:
   - get data via feature hooks (never fetch inline)
   - render loading, empty and error states
   - use `src/shared/ui` primitives and NativeWind classes with `dark:` variants
   - use `t('<feature>.<key>')` for every string
   - set accessibility props on interactive elements
3. Create the route file in `app/`:
   - `app/(tabs)/<name>.tsx` for a tab, `app/(auth)/<name>.tsx` for unauthenticated flows, or `app/<name>.tsx` / `app/<name>/[id].tsx` for stack screens
   ```tsx
   import { NameScreen } from '@/features/<feature>';
   export default function Route() {
     return <NameScreen />;
   }
   ```
4. For tabs, register the title/icon in `app/(tabs)/_layout.tsx`. For dynamic routes, type and validate params with `useLocalSearchParams` + zod.
5. Add i18n keys to all locales (`add-i18n-key`).
6. Add an RNTL test rendering the screen's states (`write-tests`).
7. Run `npm run check`.

## Rules
- Route files stay thin; default export is allowed only there.
- Use typed hrefs for navigation.
