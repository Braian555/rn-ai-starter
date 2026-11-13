---
name: release-eas
description: Build and ship the app with EAS Build, EAS Submit and EAS Update using the development, preview and production profiles. Use when the user wants to create a build, publish an OTA update or release to the stores.
---

# Release with EAS

Profiles are defined in `eas.json`: `development`, `preview`, `production`. See `docs/deployment.md`.

## Steps
1. Pre-flight: clean git tree, `npm run check` passes, version/`runtimeVersion` reviewed in `app.json`/`app.config.ts`.
2. Log in: `npx eas-cli login`; verify with `npx eas-cli whoami`. First time: `npx eas-cli build:configure`.
3. Choose the path:
   - **Dev client**: `eas build --profile development --platform <ios|android>`
   - **Internal preview**: `eas build --profile preview --platform all`
   - **Store release**: `eas build --profile production --platform all`, then `eas submit --profile production --platform <ios|android>`
   - **JS-only change (OTA)**: `eas update --channel <preview|production> --message "<conventional message>"`. Only when no native code/config changed; otherwise build.
4. Ensure secrets exist in EAS (`eas secret:list`), not in the repo.
5. Tag the release (`git tag vX.Y.Z`) when the user asks; don't push or tag unprompted.

## Rules
- Never run store submission or production publishing without explicit user confirmation.
- Native dependency changes require a new build, not an OTA update.
