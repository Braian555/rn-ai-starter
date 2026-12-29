---
name: write-tests
description: Write Jest and React Native Testing Library tests (components, hooks, stores, API functions) and Maestro e2e flows. Use when adding tests, fixing a bug with a regression test, or improving coverage.
---

# Write tests

## Steps
1. Put tests in `src/features/<feature>/__tests__/<subject>.test.ts(x)`; shared code in `src/shared/**/__tests__/`.
2. Components: render with RNTL, query by role/label/text, interact with `userEvent`/`fireEvent`, assert visible behavior.
3. Hooks using TanStack Query: wrap in `QueryClientProvider` with a fresh `QueryClient({ defaultOptions: { queries: { retry: false } } })`; use `renderHook` + `waitFor`.
4. API functions: mock the shared client; cover success, malformed response (zod error) and failure.
5. Zustand: reset state in `beforeEach` (`store.setState(initialState, true)`); test actions and selectors.
6. Wrap in the theme/i18n providers via the shared test render helper when it exists.
7. E2E (critical flows only): add a Maestro YAML in `.maestro/` using stable `testID`s, never visible text (it changes with the language); run with `npm run e2e`.
8. Run `npm run test` and finally `npm run check`.

## Rules
- Test behavior, not implementation. Avoid snapshots except for tiny stable output.
- No network calls, no timers left running, no shared state between tests.
- Name tests as sentences: `it('shows an error when login fails')`.
