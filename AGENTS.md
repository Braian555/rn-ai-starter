# AGENTS.md

Single source of truth for every AI coding agent working in this repository
(Cursor, Claude Code, GitHub Copilot, Codex, Antigravity, and others).
Tool-specific files (`CLAUDE.md`, `.github/copilot-instructions.md`, `.cursor/rules/`) are thin adapters that point here. **Edit this file, not the adapters.**

## Project overview

`rn-ai-starter` is an Expo + React Native template, organized by feature and pre-configured for AI-assisted development. It is a single app, not a monorepo: do not add workspaces or packages ([ADR 0007](docs/adr/0007-single-app-repository.md)).

- Expo SDK 58, React Native 0.88 (New Architecture), React 19, TypeScript `strict`
- Routing: Expo Router (file-based, in `app/`)
- Server state: TanStack Query. Client state: Zustand
- Styling: NativeWind 4 (Tailwind CSS 3 classes), light/dark theme
- i18n: `react-i18next`. Forms/validation: `react-hook-form` + `zod`
- Secrets/tokens: `expo-secure-store`
- Tests: Jest + React Native Testing Library; e2e with Maestro
- Delivery: EAS Build / EAS Update, GitHub Actions CI

## Commands

Always use the npm scripts. Do not invent alternatives.

| Command             | Purpose                                         |
| ------------------- | ----------------------------------------------- |
| `npm install`       | Install dependencies                            |
| `npx expo start`    | Start the dev server                            |
| `npm run lint`      | ESLint (flat config, `eslint-config-expo`)      |
| `npm run typecheck` | `tsc --noEmit`                                  |
| `npm run test`      | Jest + RNTL                                     |
| `npm run e2e`       | Maestro flows (needs a running simulator/build) |
| `npm run check`     | lint + format check + typecheck + test. **Run before finishing** |
| `scripts/sync-ai-config` | Re-sync AI adapters from `.agents/`        |

## Architecture

```
app/                      Expo Router routes ONLY: (auth), (tabs), _layout
src/
  features/<feature>/
    components/           UI used only by this feature
    hooks/                Feature hooks (wrap queries/mutations/store)
    api/                  Network calls + zod schemas + query keys
    store/                Zustand slices (client-only state)
    __tests__/            Tests for this feature
  shared/
    ui/                   Design-system primitives (Button, Text, Input...)
    hooks/                Cross-feature hooks
    lib/                  Pure utilities, API client, query client
    config/               Env access, constants
    i18n/                 i18n setup + locale files
    theme/                Theme tokens + provider
```

Rules of the layout:

1. `app/` files are thin: import a screen/component from a feature and render it. No business logic, no data fetching.
2. A feature may import from `src/shared/*` and its own folder. **A feature must not import from another feature's internals.** Cross-feature needs go through `src/shared/` or a feature's public `index.ts`. ESLint enforces rules 2 and 3 (`no-restricted-imports`).
3. `src/shared/*` must never import from `src/features/*`.
4. Use the `@/` path alias (`@/features/auth`, `@/shared/ui/...`) across folders, and relative paths inside the same feature. No deep relative paths (`../../..`).
5. Each feature exposes a small public surface via `src/features/<feature>/index.ts`.

## Conventions

### TypeScript
- `strict` is on. No `any`; use `unknown` + narrowing or zod parsing. No `@ts-ignore` (use `@ts-expect-error` with a reason, rarely).
- Prefer `type` for shapes, `interface` only for extendable contracts. Infer types from zod schemas (`z.infer`).
- Named exports for components, hooks and utilities. Default exports only where Expo Router requires them (route files).
- Files: `kebab-case` (`login-form.tsx`, `use-login.ts`, `query-client.ts`); components/hooks stay PascalCase/camelCase as exports. Route files follow Expo Router naming.

### Components and styling
- Function components + hooks only. Keep components small and presentational; push logic into hooks.
- Style with NativeWind `className`. No inline `StyleSheet` unless a prop cannot be expressed via classes.
- Use theme tokens and `dark:` variants. Never hardcode colors.
- Reuse `src/shared/ui` primitives before creating new ones, and add each new one to the gallery in `src/features/showcase/`. Add accessibility props (`accessibilityRole`, `accessibilityLabel`) to interactive elements.

### State and data
- Server data → TanStack Query (`useQuery`/`useMutation`) with typed query-key factories in the feature's `api/`. Never copy server data into Zustand.
- Client/UI state → Zustand slice in the feature's `store/`. Use selectors (`useStore(s => s.x)`) to avoid re-renders.
- Validate every external response with zod at the API boundary.
- Persist tokens only with `expo-secure-store` on native, never AsyncStorage. On web, tokens stay in memory only ([ADR 0006](docs/adr/0006-secure-store-for-tokens.md)).

### Navigation
- Typed routes via Expo Router. Use `<Link>` / `router.push` with typed hrefs. Auth gating lives in the root `_layout` / `(auth)` group.

### i18n
- No user-facing hard-coded strings. Use `t('feature.key')` from `react-i18next`. Add keys to **every** locale file in `src/shared/i18n/locales/`.

### Testing
- Test behavior with RNTL (`screen.getByRole`, `getByText`), not implementation details.
- Co-locate tests in `src/features/<feature>/__tests__/`. Mock the network at the API layer.
- New logic and bug fixes require tests. Critical user journeys get a Maestro flow in `.maestro/`.
- Maestro flows select by `testID` (`<feature>-<element>`, e.g. `login-submit`; tabs use `tab-<name>`), never by visible text, so they pass in any language. When you rename or remove a `testID`, update the flows.

### Security
- Never commit secrets. Public config uses `EXPO_PUBLIC_*` env vars via `src/shared/config`; assume they are visible to users.
- Never log tokens or PII. Validate all untrusted input with zod.

### Git
- Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`), enforced by commitlint.
- Small focused PRs. Do not commit unless asked.

## Workflow for agents

1. Read this file and the relevant skill in `.agents/skills/` before coding.
2. For non-trivial work: plan first (see `planner` agent), then implement, then review/test.
3. Follow existing patterns in `src/features/` (use the example features as reference: `posts` for server data, `auth` for forms and client state).
4. Make the smallest change that satisfies the request. Don't refactor unrelated code or add dependencies without need.
5. Run `npm run check` and fix failures before reporting completion.

## Definition of done

- [ ] Behavior works and matches the request
- [ ] Types are strict, no `any`, no lint suppressions without reason
- [ ] Strings are internationalized; dark mode looks right
- [ ] Tests added/updated; `npm run check` passes
- [ ] No secrets, no stray `console.log`, no dead code
- [ ] Docs updated if architecture, commands or setup changed

## AI tooling map

| Path                         | Role                                                         |
| ---------------------------- | ------------------------------------------------------------ |
| `AGENTS.md`                  | Canonical instructions (this file)                           |
| `CLAUDE.md`                  | Claude Code adapter (imports this file)                      |
| `.github/copilot-instructions.md` | Copilot adapter                                         |
| `.cursor/rules/*.mdc`        | Cursor scoped rules                                          |
| `.agents/skills/<name>/SKILL.md` | Canonical skills; mirrored to `.claude/skills`, `.cursor/skills` |
| `.agents/agents/*.md`        | Canonical subagents; mirrored to `.claude/agents`, `.cursor/agents` |
| `docs/prompts.md`            | Ready-to-use prompts                                         |

Skills: `new-feature`, `new-screen`, `add-api-endpoint`, `add-component`, `write-tests`, `add-i18n-key`, `setup-backend`, `release-eas`, `debug-expo`, `add-push-notifications`, `add-deep-link`.
Subagents: `planner`, `implementer`, `reviewer`, `tester`.
