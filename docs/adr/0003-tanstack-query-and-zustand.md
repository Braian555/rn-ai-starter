# 0003. TanStack Query for server state, Zustand for client state

- Status: accepted
- Date: 2026-11-12

## Context and Problem Statement

Apps mix remote data (caching, retries, invalidation) with local state (session, preferences). Putting both in one store causes stale copies and manual syncing.

## Decision Drivers

- No duplication of server data
- Small API surface and little boilerplate
- Selector-based rendering performance

## Considered Options

- Redux Toolkit (+ RTK Query) for everything
- TanStack Query + Zustand
- React Context + `useEffect` fetching

## Decision Outcome

Chosen option: `@tanstack/react-query ^5` for anything from the network (shared `queryClient` in `src/shared/lib/query-client.ts`: `retry: 1`, `staleTime: 30_000`) and `zustand ^5` for client state (e.g. `useAuthStore`, `useThemeStore`). Mutations such as login use `useMutation` and hand the result to the store (`useLogin` -> `signIn`). Server responses are validated with zod at the API boundary; server data is never copied into Zustand.

### Consequences

- Good, because caching, retries and invalidation come for free; stores stay tiny.
- Good, because both libraries are small and well maintained.
- Bad, because contributors must learn two models and the rule of where state belongs.
- Bad, because the session (token/user) is client state derived from a server call; it is kept in Zustand deliberately as it drives navigation guards.
