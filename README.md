<div align="center">

# rn-ai-starter

**An Expo + React Native template built for AI-assisted development.**
Clone it, open it in your favorite AI coding tool, and describe the app you want.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Expo](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo)](https://expo.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![AGENTS.md](https://img.shields.io/badge/AGENTS.md-ready-8A2BE2)](AGENTS.md)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

<!-- Add a GIF or screenshots here: docs/assets/demo.gif -->

</div>

## Why

AI agents write better code when the repo tells them how. This starter pairs a production-minded Expo stack with a complete **AI layer**: one canonical `AGENTS.md`, adapters for every major tool, reusable skills, specialized subagents and ready-made prompts, so "one prompt and it starts building" actually works.

## Features

- Expo Router, TypeScript `strict`, New Architecture, `@/` path alias
- Feature-based architecture with enforced boundaries
- TanStack Query, Zustand, NativeWind, react-i18next, react-hook-form + zod
- Example auth (mock, backend-agnostic), light/dark theme, login/home/settings screens
- Quality: ESLint + Prettier, Jest + RNTL, Maestro e2e, Husky + commitlint, GitHub Actions
- Delivery: EAS Build/Submit/Update profiles
- AI-ready: `AGENTS.md`, Cursor rules, Claude Code and Copilot adapters, 9 skills, 4 subagents

## Quick start

Use this repo as a template (**Use this template** button on GitHub) or clone it:

```bash
git clone https://github.com/<you>/rn-ai-starter.git my-app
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
├── docs/                        # architecture, ai-workflow, adding-features, deployment, prompts
├── .agents/                     # canonical skills + subagents
├── .claude/ .cursor/            # symlinked mirrors (skills, agents) + Cursor rules
├── .maestro/                    # e2e flows
├── .env.example                 # public env template
├── AGENTS.md                    # single source of truth for AI agents
├── CLAUDE.md                    # Claude Code adapter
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
| Skills     | `.agents/skills/`                      | `new-feature`, `new-screen`, `add-api-endpoint`, `add-component`, `write-tests`, `add-i18n-key`, `setup-backend`, `release-eas`, `debug-expo` |
| Subagents  | `.agents/agents/`                      | `planner`, `implementer`, `reviewer`, `tester`                                                |

After editing anything in `.agents/`, run `scripts/sync-ai-config` (use `--check` in CI). Details: [docs/ai-workflow.md](docs/ai-workflow.md).

## Documentation

- [Architecture](docs/architecture.md)
- [AI workflow](docs/ai-workflow.md)
- [Adding features](docs/adding-features.md)
- [Deployment](docs/deployment.md)
- [Prompts](docs/prompts.md)

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md). Report vulnerabilities via [SECURITY.md](SECURITY.md).

## License

[MIT](LICENSE) © Braian Vidal
