# Deployment

Delivery uses [EAS](https://docs.expo.dev/eas/) (Build, Submit, Update) with three profiles in `eas.json`.

| Profile       | Distribution        | Use                                         | Update channel |
| ------------- | ------------------- | ------------------------------------------- | -------------- |
| `development` | internal, dev client | Local development with native modules       | `development`  |
| `preview`     | internal            | QA/testers via install link                 | `preview`      |
| `production`  | store               | App Store / Google Play                     | `production`   |

## One-time setup

```bash
npm install -g eas-cli        # or use npx eas-cli
eas login
eas build:configure           # links the project to your Expo account
```

Then set your own identifiers in `app.json` / `app.config.ts`: `name`, `slug`, `ios.bundleIdentifier`, `android.package`, and the EAS `projectId`.

## Environment variables and secrets

- Public values: `EXPO_PUBLIC_*` (embedded in the bundle, **not secret**). Locally in `.env` (gitignored); copy from `.env.example`.
- Per-profile values: `env` in `eas.json` or EAS environment variables.
- Sensitive build-time values: `eas secret:create` / EAS dashboard. Never commit them.

## Builds

```bash
eas build --profile development --platform ios      # dev client
eas build --profile preview --platform all          # internal testing
eas build --profile production --platform all       # store builds
```

## Submit to stores

```bash
eas submit --profile production --platform ios
eas submit --profile production --platform android
```

Requires App Store Connect / Google Play credentials (EAS can manage them interactively).

## OTA updates (EAS Update)

JavaScript and asset changes can ship without a store release:

```bash
eas update --channel preview --message "fix: correct streak calculation"
eas update --channel production --message "feat: weekly insights"
```

Rules:
- Only for JS/asset changes. Changes to native dependencies, permissions, or app config require a new build.
- Keep `runtimeVersion` policy (e.g. `appVersion`) so updates only reach compatible binaries.
- Test on `preview` before publishing to `production`; roll back by republishing a previous update.

## CI

[`ci.yml`](../.github/workflows/ci.yml) runs on every PR and on pushes to `main`:

- lint, format check, typecheck and tests with coverage;
- AI config sync check (`scripts/sync-ai-config --check`);
- `expo-doctor`;
- JavaScript export for Android and iOS (no native build, no web export).

Other workflows in `.github/workflows/` handle CodeQL, secret scanning, dependency review, PR title checks, labels, OpenSSF Scorecard and releases (release-please). Maestro e2e flows are **not** run in CI; run `npm run e2e` manually.

The optional [EAS preview workflow](../.github/workflows/eas-preview.yml) starts only when triggered manually or when a PR gets the `preview` label. It needs an EAS project and an `EXPO_TOKEN` repository secret (create the token in your Expo account settings, under access tokens).

## Release checklist

- [ ] `npm run check` passes on `main`
- [ ] Version bumped; changelog/release notes ready
- [ ] Secrets configured in EAS
- [ ] Preview build smoke-tested (login, core flows, e2e)
- [ ] Production build submitted / OTA update published
- [ ] Tag the release (`vX.Y.Z`)

The `release-eas` skill lets an agent walk through these steps with you.
