# Copilot instructions

The canonical project instructions are in [`AGENTS.md`](../AGENTS.md). Read and follow them.

Quick reminders:

- Expo Router in `app/` (thin routes only); code in `src/features/<feature>/{components,hooks,api,store,__tests__}` and `src/shared/{ui,hooks,lib,config,i18n,theme}`.
- TypeScript strict, no `any`. Use the `@/` alias.
- TanStack Query for server state, Zustand for client state, zod at API boundaries.
- NativeWind `className` styling with `dark:` variants; no hard-coded colors.
- All user-facing strings go through `react-i18next`.
- Tests with Jest + React Native Testing Library; run `npm run check` before finishing.
- Conventional Commits.

Reusable task playbooks are in [`.agents/skills/`](../.agents/skills).
