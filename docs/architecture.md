# Architecture

The project is organized **by feature**, with a small shared kernel and a thin routing layer.

```
app/                         Expo Router (routes only)
  _layout.tsx                Providers (Query, theme, i18n) + auth gating
  (auth)/                    Unauthenticated screens (login)
  (tabs)/                    Main app tabs (home, settings)
src/
  features/<feature>/
    components/              Feature UI
    hooks/                   Hooks wrapping queries, mutations and store
    api/                     API functions, zod schemas, query keys
    store/                   Zustand slices (client state)
    __tests__/               Tests
    index.ts                 Public surface
  shared/
    ui/                      Design-system primitives
    hooks/                   Cross-feature hooks
    lib/                     API client, query client, utilities
    config/                  Typed env + constants
    i18n/                    react-i18next setup + locales
    theme/                   Tokens + provider (light/dark)
```

## Dependency rules

```mermaid
flowchart TD
  app["app/ (routes)"] --> features["src/features/*"]
  app --> shared["src/shared/*"]
  features --> shared
  features -. "public index.ts only" .-> features
```

1. `app/` -> may import features (via `index.ts`) and shared.
2. `features/*` -> may import shared and **only the public `index.ts`** of other features.
3. `shared/*` -> never imports features or `app/`.
4. Use the `@/` alias for all cross-folder imports.

## Data flow

```mermaid
flowchart LR
  Screen --> Hook["feature hook"]
  Hook --> Query["TanStack Query"]
  Query --> Api["feature api/ (zod parse)"]
  Api --> Client["shared/lib api client"]
  Hook --> Store["Zustand slice (UI state)"]
```

- **Server state** (anything from the network) lives in TanStack Query. Query keys come from typed factories per feature.
- **Client state** (UI preferences, ephemeral selections, session flags) lives in Zustand slices. Use selectors.
- **Validation**: every response and form is validated with zod; types are inferred from schemas.
- **Persistence**: tokens in `expo-secure-store`; non-sensitive preferences may use a persisted Zustand store.

## Cross-cutting concerns

| Concern    | Approach                                                                              |
| ---------- | ------------------------------------------------------------------------------------- |
| Styling    | NativeWind classes; tokens in `shared/theme`; `dark:` variants                        |
| i18n       | `react-i18next`, locale files (`en.ts`, `pt.ts`) in `shared/i18n/locales`, namespaced keys per feature    |
| Auth       | Mock, API-agnostic implementation in `features/auth/api`; swap for Supabase/Firebase  |
| Navigation | Expo Router typed routes; auth gating in root `_layout`                               |
| Config     | `EXPO_PUBLIC_*` env vars read through `shared/config` only                            |
| Testing    | Jest + RNTL co-located per feature; Maestro for end-to-end flows                      |

## Decisions

- **Feature folders over layer folders**: changes stay local, and features are easy for humans and agents to find and reason about.
- **Thin routes**: Expo Router owns URLs; features own behavior. Screens are reusable and testable without the router.
- **Separate server and client state**: avoids stale copies and manual syncing.
- **API-agnostic auth**: lets you adopt any backend without touching UI code (see the `setup-backend` skill).
