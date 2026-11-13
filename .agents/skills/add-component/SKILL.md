---
name: add-component
description: Create a reusable, accessible, themed UI component with NativeWind (shared primitive in src/shared/ui or feature-local component). Use when the user asks for a new button, card, input, list item or other UI piece.
---

# Add component

## Steps
1. Decide placement:
   - Used by 2+ features or generic -> `src/shared/ui/<Name>.tsx`
   - Used by one feature -> `src/features/<feature>/components/<Name>.tsx`
   Check `src/shared/ui` first; extend an existing primitive instead of duplicating.
2. Write a function component with a named export and an explicit props `type`. Extend the underlying RN props where sensible (`ComponentProps<typeof Pressable>`).
3. Style with NativeWind `className`; support `dark:` variants and theme tokens; accept an optional `className` for overrides.
4. Accessibility: `accessibilityRole`, `accessibilityLabel`, state (`disabled`, `selected`), min 44pt touch target.
5. No hard-coded strings: take text via props or `t()`.
6. Export from the folder's `index.ts` if one exists.
7. Add an RNTL test for rendering, interaction and disabled state.
8. Run `npm run check`.

## Rules
- Presentational only: no data fetching, no store access in `shared/ui`.
- Avoid inline styles and hard-coded colors.
