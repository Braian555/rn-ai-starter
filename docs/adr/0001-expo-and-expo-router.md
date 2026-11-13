# 0001. Expo and Expo Router as the app foundation

- Status: accepted
- Date: 2026-11-12

## Context and Problem Statement

The template needs a React Native foundation with fast onboarding, managed native builds, OTA updates and a navigation model that is easy for humans and AI agents to reason about.

## Decision Drivers

- Low setup cost and reproducible native builds (EAS Build)
- OTA updates (`expo-updates`) and a clear release path
- File-based, typed routing
- New Architecture support

## Considered Options

- Expo (managed workflow, prebuild when needed) + Expo Router
- Bare React Native CLI + React Navigation
- Expo + React Navigation (code-defined routes)

## Decision Outcome

Chosen option: "Expo + Expo Router". The repo targets Expo SDK 58 (`expo ~58.0.x`), React Native 0.88.1 with `newArchEnabled: true`, React 19.3 and `expo-router ~58.0.x`. `app.json` enables `typedRoutes` and the React Compiler. Auth gating uses `Stack.Protected` guards in `app/_layout.tsx`.

### Consequences

- Good, because routes are files, links are typed and deep linking comes from the `rnaistarter` scheme.
- Good, because EAS Build/Update cover delivery (see [deployment](../deployment.md)).
- Bad, because native code outside Expo's config plugins needs prebuild/dev clients (no Expo Go for such modules).
- Bad, because SDK upgrades gate dependency versions (`npx expo install --check`).

## More Information

See [architecture](../architecture.md).
