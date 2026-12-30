<div align="center">

# rn-ai-starter

**A production-minded Expo + React Native starter: lint-enforced feature boundaries, an accessible light and dark design system, typed and validated networking, and CI from day one.**
Ready for AI coding agents too, held to the same rules as human contributors.

[![CI](https://github.com/Braian555/rn-ai-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/Braian555/rn-ai-starter/actions/workflows/ci.yml)
[![CodeQL](https://github.com/Braian555/rn-ai-starter/actions/workflows/codeql.yml/badge.svg)](https://github.com/Braian555/rn-ai-starter/actions/workflows/codeql.yml)
[![License](https://img.shields.io/github/license/Braian555/rn-ai-starter)](LICENSE)
[![Release](https://img.shields.io/github/v/release/Braian555/rn-ai-starter)](https://github.com/Braian555/rn-ai-starter/releases)
[![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo)](https://expo.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![AGENTS.md](https://img.shields.io/badge/AGENTS.md-ready-8A2BE2)](AGENTS.md)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

|       | Login | Posts | Settings | Design system |
| ----- | ----- | ----- | -------- | ------------- |
| Light | <img src="docs/assets/screenshots/login-light.png" width="180" alt="Login screen, light theme"> | <img src="docs/assets/screenshots/posts-light.png" width="180" alt="Posts list, light theme"> | <img src="docs/assets/screenshots/settings-light.png" width="180" alt="Settings screen, light theme"> | <img src="docs/assets/screenshots/showcase-light.png" width="180" alt="Design system gallery, light theme"> |
| Dark  | <img src="docs/assets/screenshots/login-dark.png" width="180" alt="Login screen, dark theme"> | <img src="docs/assets/screenshots/posts-dark.png" width="180" alt="Posts list, dark theme"> | <img src="docs/assets/screenshots/settings-dark.png" width="180" alt="Settings screen, dark theme"> | <img src="docs/assets/screenshots/showcase-dark.png" width="180" alt="Design system gallery, dark theme"> |

**[Live demo: design system gallery](https://braian555.github.io/rn-ai-starter/showcase)**

</div>

## Why this template

- **Architecture that holds:** feature-based modules whose boundaries are enforced by ESLint, not just documented. Shared code can never import from features.
- **Accessible by default:** light and dark themes with WCAG AA contrast checked by automated tests, plus accessibility props on interactive primitives.
- **Safe networking:** a typed API client with timeouts and typed errors (http, timeout, network, parse), and every response validated with Zod.
- **Secure token storage:** `expo-secure-store` on iOS and Android, memory only on web (see [ADR 0006](docs/adr/0006-secure-store-for-tokens.md)).
- **Decisions are documented:** every major choice has an [ADR](docs/adr/README.md), so you know why, not just what.
- **Secure supply chain:** CodeQL, OpenSSF Scorecard, gitleaks, dependency review and Dependabot.
- **Agent-ready with guardrails:** one canonical `AGENTS.md`, thin adapters per tool, 11 skills and 4 subagents (details below).
- **Small on purpose:** advanced topics (offline-first, observability, push, deep links) are guides and skills, not forced dependencies.

## Where to look

### Implemented in the code

| Topic | Where to find it |
| ----- | ---------------- |
| Architecture | [`docs/architecture.md`](docs/architecture.md), [`src/features/`](src/features), [`src/shared/`](src/shared). Boundaries are enforced by lint in [`eslint.config.js`](eslint.config.js) |
| Documented decisions | [`docs/adr/`](docs/adr/README.md) |
| Unit and component tests | [`src/features/auth/__tests__/`](src/features/auth/__tests__), [`src/shared/lib/__tests__/`](src/shared/lib/__tests__), [`jest.config.js`](jest.config.js) |
| End-to-end test (run manually) | [`.maestro/login.yaml`](.maestro/login.yaml), a login flow that selects by `testID`; CI does not run it |
| CI and releases | [`ci.yml`](.github/workflows/ci.yml), [`release.yml`](.github/workflows/release.yml), [`release-please-config.json`](release-please-config.json), [`eas.json`](eas.json) |
| Security | [`SECURITY.md`](SECURITY.md), [`codeql.yml`](.github/workflows/codeql.yml), [`scorecard.yml`](.github/workflows/scorecard.yml), [`gitleaks.yml`](.github/workflows/gitleaks.yml), [`secure-storage.ts`](src/shared/lib/secure-storage.ts) |
| API client and validation | [`api-client.ts`](src/shared/lib/api-client.ts) (errors and timeout), [`posts-api.ts`](src/features/posts/api/posts-api.ts) (public API, responses validated with zod), [`schemas.ts`](src/features/auth/schemas.ts) (form validation). Auth is a mock |
| Design system gallery | [`app/showcase.tsx`](app/showcase.tsx), a public route that renders the real components. [`pages.yml`](.github/workflows/pages.yml) can publish it (opt-in) |
| Accessibility and i18n | [`src/shared/ui/`](src/shared/ui) (basic roles and labels), [`src/shared/i18n/`](src/shared/i18n) (`en`, `pt`) |
| Collaboration | [`CONTRIBUTING.md`](CONTRIBUTING.md), [`CODEOWNERS`](.github/CODEOWNERS), [PR template](.github/PULL_REQUEST_TEMPLATE.md), [`commitlint.config.js`](commitlint.config.js), [`SUPPORT.md`](SUPPORT.md) |
| AI-assisted workflow | [`AGENTS.md`](AGENTS.md), [`docs/ai-workflow.md`](docs/ai-workflow.md), [`.agents/`](.agents) |

### Guides and skills only (not installed)

| Topic | Guide or skill |
| ----- | -------------- |
| Offline-first | [`docs/offline-first.md`](docs/offline-first.md) |
| Crash reporting and analytics | [`docs/observability.md`](docs/observability.md) |
| Push notifications | [`add-push-notifications`](.agents/skills/add-push-notifications/SKILL.md) |
| Deep links | [`add-deep-link`](.agents/skills/add-deep-link/SKILL.md) |
| Real backend | [`setup-backend`](.agents/skills/setup-backend/SKILL.md) |

## Features

- Expo Router, TypeScript `strict`, New Architecture, `@/` path alias
- Feature-based architecture with import boundaries enforced by ESLint
- TanStack Query, Zustand, NativeWind, react-i18next, react-hook-form + zod
- Example auth (mock, backend-agnostic), light/dark theme, login/home/settings screens
- Example `posts` feature (list and detail from a public API) and a design system gallery at `/showcase`
- Quality: ESLint + Prettier, Jest + RNTL, a Maestro login flow (manual), Husky + commitlint, GitHub Actions
- Delivery: EAS Build/Submit/Update profiles, release-please, CodeQL, Scorecard, gitleaks
- AI-ready: `AGENTS.md`, Cursor rules, Claude Code and Copilot adapters, 11 skills, 4 subagents

## Quick start

Requires Node 22 or newer. Use this repo as a template (**Use this template** button on GitHub) or clone it:

```bash
git clone https://github.com/Braian555/rn-ai-starter.git my-app
cd my-app

# Make it yours: run once. Add --dry-run to preview the changes.
node scripts/setup-app --name "My App" --bundle-id com.acme.myapp --owner your-github-user

npm install
cp .env.example .env   # optional: EXPO_PUBLIC_API_URL
npx expo start
```

[`scripts/setup-app`](scripts/setup-app) replaces the template name, slug, scheme, bundle ID and GitHub owner, removes the placeholder EAS IDs and refreshes `package-lock.json`. Run `node scripts/setup-app --help` to see all options.

Press `i` for iOS simulator, `a` for Android, or scan the QR code with Expo Go.

| Script              | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run lint`      | ESLint                                |
| `npm run format`    | Prettier (`format:check` to verify)   |
| `npm run typecheck` | TypeScript, no emit                   |
| `npm run test`      | Jest + React Native Testing Library   |
| `npm run e2e`       | Maestro flows (manual, see below)     |
| `npm run check`     | lint + format check + typecheck + test |

### End-to-end tests

The Maestro flow runs manually; CI does not run it. It needs the [Maestro CLI](https://docs.maestro.dev) and the native app installed on a simulator or emulator (Expo Go is not enough, because the flow launches the app by its bundle ID). The flow selects by `testID`, so it works in any device language.

```bash
npx expo run:ios       # or: npx expo run:android
npm run e2e           # in another terminal
```

## Stack

| Area          | Choice                                          |
| ------------- | ----------------------------------------------- |
| Framework     | Expo SDK 58, React Native 0.88, React 19 (New Architecture) |
| Language      | TypeScript 6 (strict)                           |
| Routing       | Expo Router (file-based, typed routes)          |
| Server state  | TanStack Query                                  |
| Client state  | Zustand                                         |
| Styling       | NativeWind 4 + Tailwind CSS 3                   |
| i18n          | react-i18next                                   |
| Forms         | react-hook-form + zod                           |
| Secure storage| expo-secure-store                               |
| Testing       | Jest, React Native Testing Library, Maestro     |
| Tooling       | ESLint 9, Prettier, Husky, lint-staged, commitlint|
| Delivery      | EAS Build, Submit, Update; GitHub Actions       |

## Project structure

```
.
├── app/                         # Expo Router routes only
│   ├── _layout.tsx              # providers + auth gating
│   ├── (auth)/login.tsx
│   ├── (tabs)/                  # index, posts/, settings
│   ├── showcase.tsx             # public design system gallery
│   └── +not-found.tsx           # localized 404 screen
├── src/
│   ├── features/
│   │   ├── auth/                # components, hooks, api (mock), store, schemas, __tests__
│   │   ├── home/
│   │   ├── posts/               # list/detail from a public API, validated with zod
│   │   ├── settings/
│   │   └── showcase/            # gallery of shared/ui
│   └── shared/
│       ├── ui/                  # Button, Card, Text, TextField, Screen...
│       ├── lib/                 # api-client, query-client, secure-storage, cn
│       ├── config/env.ts        # EXPO_PUBLIC_* access
│       ├── i18n/                # setup + locales (en, pt)
│       └── theme/               # global.css, theme store, useTheme
├── docs/                        # architecture, adr/, ROADMAP, offline-first, observability, guides
├── .agents/                     # canonical skills + subagents
├── .claude/ .cursor/            # symlinked mirrors (skills, agents) + Cursor rules
├── .maestro/                    # e2e flows
├── .github/                     # workflows, CODEOWNERS, templates
├── .env.example                 # public env template
├── AGENTS.md                    # single source of truth for AI agents
├── CLAUDE.md                    # Claude Code adapter
├── CHANGELOG.md                 # release-please managed
└── scripts/sync-ai-config       # keeps adapters in sync
```

See [docs/architecture.md](docs/architecture.md).

## Working with AI agents

AI agents follow the same rules as humans here, and the rules are enforced by tooling, not by trust:

- **Boundaries:** cross-feature imports fail ESLint, whoever wrote the code.
- **Definition of done:** `npm run check` (lint, format, typecheck, tests) must pass before any change is complete.
- **No drift:** skills and subagents live once in `.agents/`, and CI runs `scripts/sync-ai-config --check` so tool adapters never fall out of sync.
- **Separation of roles:** the `reviewer` subagent is read-only and reports Blocker / Should fix / Nit without editing code.

Example prompt for Cursor, Claude Code, Copilot, Codex or Antigravity:

```text
Add a habits feature with a list and detail screen.
Use the planner agent first, then implement following AGENTS.md and run npm run check.
```

More prompts: [docs/prompts.md](docs/prompts.md).

### What's inside the AI layer

| Piece      | Where                                  | Details                                                                                       |
| ---------- | -------------------------------------- | --------------------------------------------------------------------------------------------- |
| Instructions | `AGENTS.md`                          | Commands, architecture, conventions, definition of done. Read by all major tools              |
| Adapters   | `CLAUDE.md`, `.github/copilot-instructions.md`, `.cursor/rules/` | Thin pointers to `AGENTS.md`                                      |
| Skills     | `.agents/skills/`                      | `new-feature`, `new-screen`, `add-api-endpoint`, `add-component`, `write-tests`, `add-i18n-key`, `setup-backend`, `release-eas`, `debug-expo`, `add-push-notifications`, `add-deep-link` |
| Subagents  | `.agents/agents/`                      | `planner`, `implementer`, `reviewer`, `tester`                                                |

After editing anything in `.agents/`, run `scripts/sync-ai-config` (use `--check` in CI). Details: [docs/ai-workflow.md](docs/ai-workflow.md).

## Documentation

- [Architecture](docs/architecture.md)
- [AI workflow](docs/ai-workflow.md)
- [Adding features](docs/adding-features.md)
- [Deployment](docs/deployment.md)
- [Prompts](docs/prompts.md)
- [Architecture decision records](docs/adr/README.md)
- [Offline-first guide](docs/offline-first.md)
- [Observability guide](docs/observability.md)
- [Roadmap](docs/ROADMAP.md)
- [Changelog](CHANGELOG.md)
- [Support](SUPPORT.md)
- Skills: [`add-push-notifications`](.agents/skills/add-push-notifications/SKILL.md), [`add-deep-link`](.agents/skills/add-deep-link/SKILL.md)

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Report vulnerabilities via [SECURITY.md](SECURITY.md).

## Maintainer

Maintained by **Braian Vidal**. Questions and ideas: see [SUPPORT.md](SUPPORT.md).

## License

[MIT](LICENSE) © Braian Vidal
