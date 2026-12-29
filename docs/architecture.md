# Architecture

The project is organized **by feature**, with a small shared kernel and a thin routing layer.

```
app/                         Expo Router (routes only)
  _layout.tsx                Providers (Query, theme, i18n) + auth gating
  (auth)/                    Unauthenticated screens (login)
  (tabs)/                    Main app tabs (home, posts, settings)
  showcase.tsx               Public design system gallery, outside the auth guards
  +not-found.tsx             Localized 404 for unmatched routes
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

## Layers

```mermaid
flowchart TD
  subgraph routes["app/ (Expo Router, thin wrappers)"]
    root["_layout.tsx: providers + auth guards"]
    authGroup["(auth)/login"]
    tabsGroup["(tabs)/index, posts, settings"]
    showcaseRoute["showcase (public)"]
  end
  subgraph features["src/features/*  (public index.ts only)"]
    auth["auth"]
    home["home"]
    posts["posts"]
    settings["settings"]
    showcase["showcase"]
  end
  subgraph shared["src/shared/*"]
    ui["ui"]
    lib["lib: api-client, query-client, secure-storage, preferences-storage"]
    config["config"]
    i18n["i18n"]
    theme["theme"]
  end
  routes --> features
  routes --> shared
  features --> shared
```

## Dependency rules

1. `app/` may import features (via `index.ts`) and shared.
2. `features/*` may import shared and **only the public `index.ts`** of other features.
3. `shared/*` never imports features or `app/`.
4. Use the `@/` alias for all cross-folder imports.

ESLint enforces the feature and shared boundaries with `no-restricted-imports` in `eslint.config.js` (see [ADR 0002](adr/0002-feature-based-structure.md)). It checks static `import`/`export ... from` only: `require()`, `import()` and `jest.mock()` still depend on code review.

## Data flow

```mermaid
flowchart LR
  Screen --> Hook["feature hook"]
  Hook --> Query["TanStack Query (useQuery / useMutation)"]
  Query --> Api["feature api/ (zod parse)"]
  Api --> Client["shared/lib/api-client (fetch)"]
  Client --> Backend[("REST backend")]
  Hook --> Store["Zustand slice (client state)"]
```

- **Server state** lives in TanStack Query. The shared `queryClient` uses `retry: 1` and `staleTime: 30s`. Query keys come from typed factories per feature.
- **Client state** (session, theme preference) lives in Zustand slices; use selectors.
- **Validation**: responses and forms are validated with zod; types are inferred from schemas. `apiClient` returns `unknown` on purpose.
- **Persistence**: tokens in `expo-secure-store` via `shared/lib/secure-storage`. Theme and language go through the separate `shared/lib/preferences-storage` (its own keychain service on iOS/Android, `localStorage` on web) and are validated with zod on read. Never put tokens there: on web, `secure-storage` stays in memory.

See [ADR 0003](adr/0003-tanstack-query-and-zustand.md).

## Auth flow

The auth API in `features/auth/api/auth-api.ts` is a **mock** (no network); swap the bodies for a real backend using the `setup-backend` skill.

```mermaid
sequenceDiagram
  participant App as RootLayout
  participant Store as useAuthStore
  participant SS as secure-store
  participant API as auth-api
  participant UI as Login screen

  App->>Store: restore() on mount (status = loading, splash visible)
  Store->>SS: get("auth.token")
  alt no token
    Store-->>App: status = unauthenticated
  else token found
    Store->>API: fetchMe(token)
    alt valid
      Store-->>App: status = authenticated
    else invalid
      Store->>SS: remove("auth.token")
      Store-->>App: status = unauthenticated
    end
  end
  App->>App: Stack.Protected guards pick (tabs) or (auth)
  UI->>API: useLogin -> login(email, password)
  API-->>UI: { token, user }
  UI->>Store: signIn(session)
  Store->>SS: set("auth.token", token)
  Store-->>App: status = authenticated, guards switch to (tabs)
```

Sign-out removes the token and sets `unauthenticated`; the guards route back to `(auth)`. See [ADR 0006](adr/0006-secure-store-for-tokens.md).

## Cross-cutting concerns

| Concern    | Approach                                                                              |
| ---------- | ------------------------------------------------------------------------------------- |
| Styling    | NativeWind classes; color tokens in `shared/theme/colors.js`; `dark:` variants        |
| i18n       | `react-i18next`, locale files (`en.ts`, `pt.ts`) in `shared/i18n/locales`, namespaced keys per feature    |
| Auth       | Mock, API-agnostic implementation in `features/auth/api`; swap for Supabase/Firebase  |
| Navigation | Expo Router typed routes; auth gating in root `_layout`                               |
| Config     | `EXPO_PUBLIC_*` env vars read through `shared/config` only, validated with zod        |
| Errors     | Root `ErrorBoundary` (`shared/ui/error-screen.tsx`) with a retry button               |
| Testing    | Jest + RNTL co-located per feature; Maestro for end-to-end flows                      |

## Trade-offs

| Decision | Benefit | Cost |
| -------- | ------- | ---- |
| Feature folders ([0002](adr/0002-feature-based-structure.md)) | Local changes, clear public surface | Some folder overhead |
| TanStack Query + Zustand ([0003](adr/0003-tanstack-query-and-zustand.md)) | No stale copies, small stores | Two mental models |
| NativeWind 4 ([0004](adr/0004-nativewind-styling.md)) | Tokens, `dark:` variants, familiar classes | Pinned to Tailwind 3; a few inline styles remain |
| Expo + Router ([0001](adr/0001-expo-and-expo-router.md)) | Typed file routes, EAS builds and OTA | Native modules need dev clients; SDK-gated versions |
| Secure store for tokens ([0006](adr/0006-secure-store-for-tokens.md)) | OS keystore, one access point | Small values only; no web equivalent |
| Single app, no monorepo ([0007](adr/0007-single-app-repository.md)) | One install, one lockfile, little config | `shared/ui` cannot be installed by other projects |
| Mock auth | Runs with zero setup | Must be replaced before production |
| Root guard returns `null` while loading | No flash of wrong screen (splash stays) | Nothing renders if `restore()` never settles |

## Decisions

Architecture decisions are recorded as [ADRs](adr/README.md).

## Related guides

- [Offline-first](offline-first.md), [Observability (Sentry and analytics)](observability.md)
- Skills: `add-push-notifications`, `add-deep-link`
