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
- JavaScript export for Android, iOS and web (no native build).

Other workflows in `.github/workflows/` handle CodeQL, secret scanning, dependency review, PR title checks, labels, OpenSSF Scorecard and releases (release-please). Maestro e2e flows are **not** run in CI; run `npm run e2e` manually.

The optional [EAS preview workflow](../.github/workflows/eas-preview.yml) starts only when triggered manually (**Actions > EAS Preview > Run workflow**, then pick the branch). It needs an EAS project and an `EXPO_TOKEN` repository secret (create the token in your Expo account settings, under access tokens). Without the secret, the run passes and skips the build.

Two repository settings are required:

- **Settings > Advanced Security**: enable **Dependency graph**, or the dependency review fails.
- **Settings > Actions > General**: allow GitHub Actions to create pull requests, or release-please cannot open the release PR.

Dependabot updates GitHub Actions and the npm packages that Expo does not manage. Update the Expo-managed ones with `npx expo install --fix`.

## Web demo (GitHub Pages)

[`pages.yml`](../.github/workflows/pages.yml) publishes the web export, including the public `/showcase` gallery. It is off by default, so clones do not fail. To enable it:

1. In **Settings > Pages**, set the source to **GitHub Actions**.
2. In **Settings > Secrets and variables > Actions > Variables**, create `DEPLOY_WEB_DEMO` with the value `true`.
3. Push to `main`, or run the workflow manually.

How it works:

- `PAGES_BASE_URL` (e.g. `/rn-ai-starter`) becomes `experiments.baseUrl` in `app.config.ts`. Only this workflow sets it; other builds are unaffected.
- `web.output: "static"` writes one HTML file per route, so Pages serves `/showcase` from `showcase.html`.
- `404.html` covers routes without their own file, such as `/posts/123`. Pages answers with status 404, but the app loads and resolves the URL.
- `public/.nojekyll` is copied to the export, so Pages never ignores the `_expo/` folder.

To test the same output locally, export it into a folder named after the subpath and serve the parent folder:

```bash
PAGES_BASE_URL=/rn-ai-starter npx expo export --platform web --output-dir dist/pages/rn-ai-starter
cp dist/pages/rn-ai-starter/+not-found.html dist/pages/rn-ai-starter/404.html
npx serve dist/pages   # open http://localhost:3000/rn-ai-starter/showcase
```

## Release checklist

- [ ] `npm run check` passes on `main`
- [ ] Version bumped; changelog/release notes ready
- [ ] Secrets configured in EAS
- [ ] Preview build smoke-tested (login, core flows, e2e)
- [ ] Production build submitted / OTA update published
- [ ] Tag the release (`vX.Y.Z`)

The `release-eas` skill lets an agent walk through these steps with you.
