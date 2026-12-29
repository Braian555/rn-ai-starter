# Contributing

Thanks for helping improve rn-ai-starter! Humans and AI agents are both welcome contributors.

## Getting started

```bash
git clone https://github.com/Braian555/rn-ai-starter.git
cd rn-ai-starter
npm install
npx expo start
```

Read [AGENTS.md](AGENTS.md) (conventions) and [docs/architecture.md](docs/architecture.md) first.

## Workflow

1. Open an issue (or comment on an existing one) for non-trivial changes.
2. Fork and create a branch: `feat/short-description`, `fix/short-description`, `docs/...`.
3. Make focused changes following the architecture and conventions in `AGENTS.md`.
4. Add or update tests and docs.
5. Run the full check:
   ```bash
   npm run check    # lint + format check + typecheck + test
   npm run test:coverage   # optional: enforces coverage thresholds (also run in CI)
   ```
6. If you changed anything in `.agents/`, run `scripts/sync-ai-config`.
7. Open a PR using the template.

## Commit messages

[Conventional Commits](https://www.conventionalcommits.org), enforced by commitlint:

```
feat(auth): add biometric unlock
fix(habits): correct streak reset at midnight
docs: clarify EAS update rules
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.

## Versioning and releases

- The project follows [Semantic Versioning](https://semver.org): `feat` bumps minor, `fix`/`perf` bump patch, and `!` or a `BREAKING CHANGE:` footer bumps major (minor while the version is `0.x`).
- PRs are **squash-merged**, so the **PR title** becomes the commit message and must be a valid Conventional Commit (checked by the `PR title` workflow).
- [release-please](https://github.com/googleapis/release-please) opens a release PR that updates `CHANGELOG.md` and the version. Merging it creates the tag and GitHub release. Do not edit `CHANGELOG.md` or the version by hand.

## Pull request checklist

- [ ] `npm run check` passes
- [ ] Tests cover the change
- [ ] Docs/`AGENTS.md` updated when behavior, commands or conventions change
- [ ] No secrets, no unrelated changes
- [ ] Strings localized; dark mode verified for UI changes

## Contributing with AI tools

AI-assisted contributions are fine. You are responsible for what you submit: review the diff, run `npm run check`, and make sure the PR is small and understandable. Improvements to skills, subagents or rules are especially valued; keep them concise and verifiable.

## Code of Conduct

By participating you agree to the [Code of Conduct](CODE_OF_CONDUCT.md). Security issues: see [SECURITY.md](SECURITY.md).
