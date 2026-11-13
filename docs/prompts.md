# Prompts

Copy-paste prompts for AI agents (Cursor, Claude Code, Copilot, Codex, Antigravity). The repo's `AGENTS.md`, skills and subagents give the agent the context it needs, so prompts can stay short and outcome-focused.

> Tip: for large requests, start with *"Use the planner agent to plan this first, then implement."*

## One prompt, whole app

```text
Build a habit tracker with login and push notifications.
Use the planner agent first, then implement feature by feature following AGENTS.md.
Features: auth (reuse existing), habits (CRUD, daily check-in, streaks), reminders (local push notifications at a user-chosen time), settings (theme, language).
Include i18n (en + pt), dark mode, tests, and a Maestro flow for login -> create habit -> check in. Run `npm run check` at the end.
```

## Features

```text
Use the new-feature skill to add a "notes" feature: list, create, edit, delete, offline-friendly optimistic updates, pull-to-refresh, empty state.
```

```text
Add a profile feature: view and edit display name and avatar (expo-image-picker), validated with zod and react-hook-form. Add tests.
```

```text
Add push notifications with expo-notifications: permission flow, token registration through a feature `api/` function, and a settings toggle. Note anything that requires a development build.
```

## Screens and UI

```text
Use the new-screen skill to add an "Insights" tab to the habits feature showing a weekly completion chart. Handle loading/empty/error and dark mode.
```

```text
Use add-component to create a shared `Card` primitive with `elevated` and `outlined` variants, accessible and themed.
```

## Data and backend

```text
Use add-api-endpoint to add GET /habits and POST /habits with zod schemas, query keys, and mutation hooks that update the cache optimistically.
```

```text
Use the setup-backend skill to connect Supabase auth and a `habits` table with RLS policies, keeping the feature `api/` signatures unchanged.
```

## Quality

```text
Use the tester agent to write tests for the auth feature: login success, invalid credentials, session restore on startup, and logout.
```

```text
Use the reviewer agent on my uncommitted changes and list blockers first.
```

```text
Add i18n for Spanish (es): translate every key in en.ts and register the locale. Use add-i18n-key.
```

## Maintenance and release

```text
The app crashes on start with "Unable to resolve module". Use debug-expo to find and fix the root cause.
```

```text
Use release-eas to prepare a preview build for both platforms and tell me exactly what commands will run before running them.
```

## Writing good prompts

1. State the **outcome**, not the implementation steps.
2. Name the skill/agent if you know which applies; otherwise the agent will pick.
3. Give constraints: platforms, libraries, locales, acceptance criteria.
4. Ask for `npm run check` to pass before the agent reports done.
5. Iterate in small slices for big apps (auth -> data -> UI -> polish).
