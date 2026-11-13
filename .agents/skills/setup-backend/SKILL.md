---
name: setup-backend
description: Replace the mock auth/API layer with a real backend such as Supabase, Firebase or a custom REST API, keeping the feature architecture intact. Use when the user wants to connect a backend, real login, database or storage.
---

# Setup backend

The template ships with a mock, API-agnostic auth and data layer. Swap implementations behind the existing feature `api/` functions so components and hooks do not change.

## Steps
1. Ask (or infer) which backend: Supabase, Firebase, or custom REST. Install only that SDK with `npx expo install`.
2. Add public config to `.env` (gitignored) and `.env.example`; expose via `src/shared/config` using `EXPO_PUBLIC_*` names. Service-role/admin keys must **never** be in the app.
3. Create the client in `src/shared/lib/<backend>.ts` (single instance). Store sessions with `expo-secure-store` through the SDK's storage adapter.
4. Re-implement `src/features/auth/api/*` (`signIn`, `signUp`, `signOut`, `getSession`) with the same signatures and zod-validated return types.
5. Re-implement data functions in each feature's `api/`; keep query keys and hooks unchanged.
6. Supabase: enable Row Level Security on every table and write policies; generate DB types (`supabase gen types`). Firebase: configure security rules, use the JS SDK (Expo Go compatible) unless native modules are required (then use a dev build).
7. Update tests' mocks and `docs/deployment.md` env notes; add the env vars to EAS secrets (`eas secret:create`).
8. Run `npm run check` and manually test login/logout/session restore.

## Rules
- No backend calls from components; only through feature `api/`.
- Never commit keys. Treat `EXPO_PUBLIC_*` as public.
