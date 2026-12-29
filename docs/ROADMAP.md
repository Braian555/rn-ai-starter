# Roadmap

Direction for the template. Items are intentions, not commitments. Scope stays small on purpose: advanced topics are documented as guides and skills rather than shipped as dependencies.

## Now (in the template)

- Feature-based structure with `auth`, `home`, `settings` reference features
- `posts`: example list/detail feature backed by a public API, with zod-validated responses
- `showcase`: public design system gallery at `/showcase`, with an opt-in [GitHub Pages deploy](deployment.md#web-demo-github-pages)
- Expo SDK 58 / React Native 0.88 (New Architecture), Expo Router, TanStack Query, Zustand, NativeWind, i18n (en, pt)
- Mock auth with tokens in `expo-secure-store`
- Feature boundaries enforced by ESLint (`no-restricted-imports`)
- Maestro login flow (run manually) that selects by `testID`, so it does not depend on the device language
- `scripts/setup-app` to rename a fresh clone
- AI tooling: `AGENTS.md`, skills, subagents, sync script
- [ADRs](adr/README.md) and [architecture](architecture.md) docs

## Documented, opt-in (guides and skills)

- Push notifications: skill `add-push-notifications`
- Deep linking: skill `add-deep-link`
- [Offline-first](offline-first.md) with persisted TanStack Query cache
- [Sentry and analytics](observability.md)
- Real backend: skill `setup-backend`

## Next

- Light and dark screenshots and the live demo link in the README
- More Maestro flows for critical journeys

## Later

- Reference implementations behind separate branches or templates for offline-first and push
- Evaluate NativeWind / Tailwind major upgrade ([ADR 0004](adr/0004-nativewind-styling.md))
- Additional locales

## Out of scope

- Shipping a backend
- Workspaces or a monorepo, until one of the triggers in [ADR 0007](adr/0007-single-app-repository.md) is real
- Heavy UI kits or state libraries beyond the chosen stack

Propose changes through an issue or a pull request.
