# 0002. Feature-based project structure

- Status: accepted
- Date: 2026-11-12

## Context and Problem Statement

Layer-based folders (`components/`, `hooks/`, `screens/`) scatter one change across the tree and blur ownership. We need a layout where a change stays local and boundaries are enforceable.

## Decision Drivers

- Local, reviewable changes
- Clear public surface per module
- Easy navigation for AI agents with limited context

## Considered Options

- Layer folders at the top level
- `src/features/<feature>/{components,hooks,api,store,__tests__}` plus `src/shared/*`, routes in `app/`

## Decision Outcome

Chosen option: feature folders. Current features: `auth`, `home`, `settings`; each exposes a public `index.ts`. Rules: `app/` stays thin, features import `shared` or another feature's `index.ts` only, `shared` never imports features, and the `@/` alias is used instead of deep relative paths. The rules are documented in `AGENTS.md`.

### Consequences

- Good, because features can be added, moved or deleted as a unit (see [adding features](../adding-features.md)).
- Good, because the dependency direction is simple (see [architecture](../architecture.md)).
- Good, because ESLint enforces the boundaries with `no-restricted-imports`. Dynamic imports, `require()` and `jest.mock()` are not covered and still depend on review.
- Bad, because small apps carry some folder overhead.
