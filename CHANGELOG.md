# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).
From the next release on, this file is maintained automatically by [release-please](https://github.com/googleapis/release-please) from Conventional Commits.

## [0.3.0](https://github.com/Braian555/rn-ai-starter/compare/rn-ai-starter-v0.2.0...rn-ai-starter-v0.3.0) (2026-12-30)


### Features

* add a localized not-found screen ([8fabd7b](https://github.com/Braian555/rn-ai-starter/commit/8fabd7bf87d6b64982ed03eb1e4cdf532fdee345))


### Bug Fixes

* limit the content width on large screens ([f58428c](https://github.com/Braian555/rn-ai-starter/commit/f58428c2283b80a0e4f0eac53a0db579de3dbde8))
* polish tab icons, desktop width and not-found screen ([51d57c3](https://github.com/Braian555/rn-ai-starter/commit/51d57c33d926c01059cb2676097a447849a0f5e3))
* use real icons in the tab bar ([22291c0](https://github.com/Braian555/rn-ai-starter/commit/22291c016c09a31c235a2e9fa1d63846bd0aebc4))

## [0.2.0](https://github.com/Braian555/rn-ai-starter/compare/1172384e9b8b0d7548ec4e042a9cd8d503217bf4...rn-ai-starter-v0.2.0) (2026-12-29)


### Features

* add posts example feature backed by a public API ([3e8ecaf](https://github.com/Braian555/rn-ai-starter/commit/3e8ecaf95deaeb86900fe649b6cc8e68e40ca2d8))
* add public design system showcase and GitHub Pages deploy ([1abf8c1](https://github.com/Braian555/rn-ai-starter/commit/1abf8c17f3d88a9485c36266362eaab96fe8fe36))
* add push notifications and deep link skills ([49a0223](https://github.com/Braian555/rn-ai-starter/commit/49a0223d695f0c70cd0d213509920fa8fbf6c821))
* add setup-app script and align app version with release-please ([deae8d2](https://github.com/Braian555/rn-ai-starter/commit/deae8d20831709f18a77c363bb4874ca346a7e7e))
* initial release of rn-ai-starter ([1172384](https://github.com/Braian555/rn-ai-starter/commit/1172384e9b8b0d7548ec4e042a9cd8d503217bf4))
* strengthen design system tokens, contrast, accessibility and preferences storage ([79206ca](https://github.com/Braian555/rn-ai-starter/commit/79206ca25385cefab1e5c6a54dade6a7f51ebfb9))


### Bug Fixes

* harden auth session restore, api client and web secure storage ([f08a453](https://github.com/Braian555/rn-ai-starter/commit/f08a45343549e7cfe42d846f457799ff60b7e7ec))

## [Unreleased]

### Added

- Release automation (release-please), PR title lint, labeler and CODEOWNERS.
- Security workflows: CodeQL, OpenSSF Scorecard, dependency review and gitleaks.
- CI coverage thresholds, Expo Doctor, export sanity check and AI config sync check.
- Additional tests for auth API, session restore errors, home, settings and the API client.

## [0.1.0] - 2026-11-12

### Added

- Initial release: Expo SDK 58 + React Native 0.88 feature-based template.
- Expo Router, TanStack Query, Zustand, NativeWind, react-i18next, react-hook-form + zod, expo-secure-store.
- Mock auth flow, home and settings example features with light/dark theme and en/pt locales.
- Jest + RNTL tests, Maestro login flow, commitlint/husky/lint-staged.
- AI tooling: `AGENTS.md`, skills, subagents and sync script.
- GitHub Actions CI, EAS preview workflow, Dependabot, issue and PR templates.

[Unreleased]: https://github.com/Braian555/rn-ai-starter/compare/rn-ai-starter-v0.2.0...HEAD
[0.1.0]: https://github.com/Braian555/rn-ai-starter/commit/1172384e9b8b0d7548ec4e042a9cd8d503217bf4
