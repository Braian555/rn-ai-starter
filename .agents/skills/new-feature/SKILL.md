---
name: new-feature
description: Scaffold a complete feature module under src/features/<feature> (components, hooks, api, store, tests, route, i18n). Use when the user asks to add a new feature, domain or vertical slice such as "habits", "profile" or "notifications".
---

# New feature

## Steps
1. Pick a singular kebab-case name, e.g. `habits`. Check `src/features/` for an existing module to avoid duplicates and to copy patterns from.
2. Create the structure:
   ```
   src/features/<feature>/
     index.ts            # public surface (screens, hooks, types)
     components/
     hooks/
     api/                # client calls + zod schemas + query keys
     store/              # only if client state is needed
     __tests__/
   ```
3. Define domain types as zod schemas in `api/schemas.ts`; export `z.infer` types.
4. Add `api/<feature>.api.ts` (see the `add-api-endpoint` skill) and a query-key factory in `api/keys.ts`.
5. Add hooks (`useThings`, `useCreateThing`) wrapping TanStack Query. Add a Zustand slice only for UI/client state.
6. Build the screen component(s) in `components/` using `src/shared/ui` primitives (see `new-screen`, `add-component`).
7. Add the route in `app/` as a thin wrapper that imports the screen from `@/features/<feature>`.
8. Add i18n keys under the `<feature>` namespace in every locale (see `add-i18n-key`).
9. Write tests (see `write-tests`).
10. Run `npm run check`.

## Rules
- Never import from another feature's internals; use `src/shared/` or the other feature's `index.ts`.
- Server data lives in TanStack Query, not Zustand.
- Keep the public `index.ts` minimal.
