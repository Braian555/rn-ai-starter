# 0007. Single app repository instead of a monorepo

- Status: accepted
- Date: 2026-12-28

## Context and Problem Statement

The template ships one Expo app, a design system in `src/shared/ui` and a public gallery of it. Starters often split these into workspace packages (`apps/mobile`, `packages/ui`, `apps/docs`). Should this one do the same, and if not, when should a project created from it migrate?

## Decision Drivers

- Clone-and-go: one install, one `package.json`, one set of commands
- Boundaries between modules that tooling can enforce
- Little configuration for people and AI agents to understand
- A cheap path to a monorepo if a real need appears

## Considered Options

- A single Expo app, with boundaries enforced by lint
- A monorepo with npm workspaces (`apps/*`, `packages/*`)
- A monorepo with workspaces plus Turborepo and changesets

## Decision Outcome

Chosen option: "A single Expo app". There is only one consumer of the shared code, so packages would add configuration without enabling any reuse. ESLint already enforces the boundaries that packages would give ([ADR 0002](0002-feature-based-structure.md)). The gallery is a route of the same app (`app/showcase.tsx`), published by the web export, so it renders the real components and needs no Storybook or separate docs app.

### When to migrate

Migrate when at least one of these is true today, not when it might be later:

- A second deployable needs the same code: another app, a separate web app, or a backend in this repository that shares zod schemas.
- The design system must be versioned and released to consumers outside this repository.
- Separate teams need independent releases or ownership that `CODEOWNERS` on folders cannot express.

These are not reasons to migrate: many features, a wish for stricter boundaries (extend the lint rules), or slow CI (cache or split the jobs first).

### How to migrate

1. Move the app to `apps/mobile` and add npm workspaces, with no other change. Confirm that the exports and native builds still work.
2. Extract only what the second consumer needs, usually `src/shared/ui` with `src/shared/theme`, or the zod schemas. `shared` never imports features, so it can move without them.
3. Update what assumes the repository root: Tailwind `content` globs, the `@/` alias, `scripts/setup-app`, release-please, the EAS project directory and the CI workflows.
4. Add a task runner such as Turborepo only if the build or test time justifies it.
5. Record the change in a new ADR that supersedes this one.

### Consequences

- Good, because setup, CI, EAS and dependency updates deal with one package and one lockfile.
- Good, because a change that touches the design system and a feature fits in one small diff.
- Bad, because `src/shared/ui` cannot be installed by another project; it has to be copied until a migration happens.
- Bad, because boundaries depend on lint and review: dynamic imports and `require()` are not covered.
- Bad, because a later migration changes paths across configs and workflows.

## Pros and Cons of the Options

### Monorepo with npm workspaces

- Good, because packages have explicit dependencies and can be shared by several apps.
- Bad, because Metro, Tailwind, TypeScript, Jest and EAS all need workspace-aware configuration, and duplicated React or native modules become possible.

### Monorepo with Turborepo and changesets

- Good, because it adds task caching and per-package releases.
- Bad, because it adds two more tools to learn and maintain, and nothing here is published as a package.

## More Information

See [architecture](../architecture.md) and the [web demo setup](../deployment.md#web-demo-github-pages).
