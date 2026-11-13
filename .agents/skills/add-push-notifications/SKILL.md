---
name: add-push-notifications
description: Add push notifications with expo-notifications (permissions, token registration, foreground/tap handling, deep-link payloads). Use when the user wants push or local notifications.
---

# Add push notifications

Adds a dependency (`expo-notifications`); confirm with the user first. Push needs a development build and a physical device (not Expo Go, not simulators for remote push).

## Steps
1. `npx expo install expo-notifications` (`expo-device` and `expo-constants` are already installed). Add `"expo-notifications"` to `plugins` in `app.json`; set the Android icon/color there if needed.
2. Create the feature `src/features/notifications/` (use the `new-feature` skill): `api/`, `hooks/`, `store/`, `__tests__/`, public `index.ts`.
3. Handler, set once at startup (e.g. `src/features/notifications/setup.ts`, called from the root layout): `Notifications.setNotificationHandler` returning `shouldShowBanner`/`shouldShowList`/`shouldPlaySound` as appropriate.
4. Hook `useRegisterPushToken`:
   - Bail out if `!Device.isDevice`.
   - Request permission with `Notifications.getPermissionsAsync` / `requestPermissionsAsync` (ask in context, not on first launch). Android 13+ also needs a channel via `setNotificationChannelAsync`.
   - Get the token with `Notifications.getExpoPushTokenAsync({ projectId })`, where `projectId` comes from `Constants.expoConfig?.extra?.eas?.projectId` (via `src/shared/config` if exposed).
   - Send it to the backend through an `api/` function (see `add-api-endpoint`), validating the response with zod. Only register when authenticated; unregister on sign-out.
5. Taps: `Notifications.addNotificationResponseReceivedListener` (and `getLastNotificationResponse` for cold start). Validate `response.notification.request.content.data` with zod, then navigate with a typed `router.push`. Never trust payload data (see `add-deep-link`).
6. Add i18n keys for any prompts/settings copy to every locale (`add-i18n-key`) and a settings toggle if useful.
7. Tests (`write-tests`): mock `expo-notifications` and `expo-device`; cover permission denied, non-device, success, and payload validation failure.
8. Run `npm run check`.

## Rules
- Never log push tokens or notification payloads that contain PII.
- The push token is not a secret credential but is user-linked; do not store it in AsyncStorage as an auth token. Keep session tokens in `expo-secure-store`.
- Sending push requires a server (Expo Push API or FCM/APNs credentials via EAS); never put server keys in the app.
