# 0004. NativeWind for styling

- Status: accepted
- Date: 2026-11-12

## Context and Problem Statement

We need consistent, themeable styling with dark mode that is quick to write and review, and familiar to web developers and AI agents.

## Decision Drivers

- Utility classes with design tokens
- First-class dark mode
- Works on iOS, Android and web

## Considered Options

- NativeWind 4 (Tailwind CSS 3)
- `StyleSheet` with a hand-rolled theme
- Styled-component libraries (Restyle, Tamagui, Unistyles)

## Decision Outcome

Chosen option: `nativewind ^4.2.7` with `tailwindcss ^3.4.19`. Color tokens live in `src/shared/theme/colors.js`, which `tailwind.config.js` imports, `darkMode: 'class'` is driven by the `useThemeStore` preference (`system | light | dark`) via NativeWind's `colorScheme`, and `global.css` is imported in the root layout. Primitives live in `src/shared/ui`.

### Consequences

- Good, because styling is declarative, with `dark:` variants and tokens instead of hard-coded colors.
- Good, because the Tailwind class vocabulary is widely known.
- Bad, because NativeWind 4 is pinned to Tailwind 3; moving to Tailwind 4 requires NativeWind 5 and a migration.
- Bad, because a few props (e.g. tab bar colors in `app/(tabs)/_layout.tsx`) cannot take classes and read the same tokens through `useThemeColor`.
