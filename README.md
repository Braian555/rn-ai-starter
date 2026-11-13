<div align="center">

# rn-ai-starter

**An Expo + React Native template built for AI-assisted development.**
Clone it, open it in your favorite AI coding tool, and describe the app you want.

[![CI](https://github.com/OWNER/rn-ai-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/OWNER/rn-ai-starter/actions/workflows/ci.yml)
[![CodeQL](https://github.com/OWNER/rn-ai-starter/actions/workflows/codeql.yml/badge.svg)](https://github.com/OWNER/rn-ai-starter/actions/workflows/codeql.yml)
[![OpenSSF Scorecard](https://api.securityscorecards.dev/projects/github.com/OWNER/rn-ai-starter/badge)](https://securityscorecards.dev/viewer/?uri=github.com/OWNER/rn-ai-starter)
[![License](https://img.shields.io/github/license/OWNER/rn-ai-starter)](LICENSE)
[![Release](https://img.shields.io/github/v/release/OWNER/rn-ai-starter)](https://github.com/OWNER/rn-ai-starter/releases)
[![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo)](https://expo.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![AGENTS.md](https://img.shields.io/badge/AGENTS.md-ready-8A2BE2)](AGENTS.md)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

<!-- Add a GIF or screenshots here: docs/assets/demo.gif -->

</div>

## Why

AI agents write better code when the repo tells them how. This starter pairs a production-minded Expo stack with a complete **AI layer**: one canonical `AGENTS.md`, adapters for every major tool, reusable skills, specialized subagents and ready-made prompts, so "one prompt and it starts building" actually works.

## Why this template

- **Production-minded, not a toy:** strict TypeScript, feature boundaries, secure token storage, zod-validated API boundary, tests, CI and release automation from day one.
- **Decisions are documented:** every major choice has an [ADR](docs/adr/README.md), so you know why, not just what.
- **AI-native:** one canonical `AGENTS.md`, adapters for every major tool, 11 skills and 4 subagents.
- **Secure supply chain:** CodeQL, OpenSSF Scorecard, gitleaks, dependency review and Dependabot.
- **Small on purpose:** advanced topics (offline-first, observability, push, deep links) are guides and skills, not forced dependencies.

## What hiring teams look for

| Signal | Where to find it |
| ------ | ---------------- |
| Architecture and boundaries | [`docs/architecture.md`](docs/architecture.md), [`src/features/`](src/features), [`src/shared/`](src/shared) |
| Documented decisions | [`docs/adr/`](docs/adr/README.md) |
| Testing discipline | [`src/features/auth/__tests__/`](src/features/auth/__tests__), [`src/shared/lib/__tests__/`](src/shared/lib/__tests__), [`.maestro/login.yaml`](.maestro/login.yaml), [`jest.config.js`](jest.config.js) |
| CI/CD and releases | [`.github/workflows/ci.yml`](.github/workflows/ci.yml), [`release.yml`](.github/workflows/release.yml), [`release-please-config.json`](release-please-config.json), [`eas.json`](eas.json), [`CHANGELOG.md`](CHANGELOG.md) |
| Security practices | [`SECURITY.md`](SECURITY.md), [`codeql.yml`](.github/workflows/codeql.yml), [`scorecard.yml`](.github/workflows/scorecard.yml), [`gitleaks.yml`](.github/workflows/gitleaks.yml), [`secure-storage.ts`](src/shared/lib/secure-storage.ts) |
| Typed, validated data layer | [`src/shared/lib/api-client.ts`](src/shared/lib/api-client.ts), [`src/features/auth/schemas.ts`](src/features/auth/schemas.ts) |
| Offline and observability thinking | [`docs/offline-first.md`](docs/offline-first.md), [`docs/observability.md`](docs/observability.md) |
| Accessibility and i18n | [`src/shared/ui/`](src/shared/ui), [`src/shared/i18n/`](src/shared/i18n) |
| Collaboration hygiene | [`CONTRIBUTING.md`](CONTRIBUTING.md), [`.github/CODEOWNERS`](.github/CODEOWNERS), [`.github/PULL_REQUEST_TEMPLATE.md`](.github/PULL_REQUEST_TEMPLATE.md), [`commitlint.config.js`](commitlint.config.js), [`SUPPORT.md`](SUPPORT.md) |
| Roadmap and product thinking | [`docs/ROADMAP.md`](docs/ROADMAP.md) |
| AI-assisted workflow | [`AGENTS.md`](AGENTS.md), [`docs/ai-workflow.md`](docs/ai-workflow.md), [`.agents/`](.agents) |

## Features

- Expo Router, TypeScript `strict`, New Architecture, `@/` path alias
- Feature-based architecture with documented boundaries (lint enforcement is on the [roadmap](docs/ROADMAP.md))
- TanStack Query, Zustand, NativeWind, react-i18next, react-hook-form + zod
- Example auth (mock, backend-agnostic), light/dark theme, login/home/settings screens
- Quality: ESLint + Prettier, Jest + RNTL, Maestro e2e, Husky + commitlint, GitHub Actions
- Delivery: EAS Build/Submit/Update profiles, release-please, CodeQL, Scorecard, gitleaks
- AI-ready: `AGENTS.md`, Cursor rules, Claude Code and Copilot adapters, 11 skills, 4 subagents

## Quick start

Use this repo as a template (**Use this template** button on GitHub) or clone it:

```bash
git clone https://github.com/OWNER/rn-ai-starter.git my-app
cd my-app
npm install
cp .env.example .env   # optional: EXPO_PUBLIC_API_URL
npx expo start
```

Press `i` for iOS simulator, `a` for Android, or scan the QR code with Expo Go.

| Script              | What it does                          |
| ------------------- | ------------------------------------- |
| `npm run lint`      | ESLint                                |
| `npm run format`    | Prettier (`format:check` to verify)   |
| `npm run typecheck` | TypeScript, no emit                   |
| `npm run test`      | Jest + React Native Testing Library   |
| `npm run e2e`       | Maestro flows                         |
| `npm run check`     | lint + typecheck + test               |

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
│   └── (tabs)/{index,settings}.tsx
├── src/
│   ├── features/
│   │   ├── auth/                # components, hooks, api (mock), store, schemas, __tests__
│   │   ├── home/
│   │   └── settings/
│   └── shared/
│       ├── ui/                  # Button, Text, TextField, Screen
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

## Build with AI

Open the project in Cursor, Claude Code, Copilot, Codex or Antigravity and try:

```text
Build a habit tracker with login and push notifications.
Use the planner agent first, then implement feature by feature following AGENTS.md.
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
