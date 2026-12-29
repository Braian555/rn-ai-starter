/**
 * Single source of truth for colors. CommonJS because `tailwind.config.js` runs in plain Node.
 *
 * In classes: `bg-surface dark:bg-surface-dark`. For props that cannot take classes, use
 * `useThemeColor(colors.surface)`. Text pairs must keep a contrast of at least 4.5:1
 * (enforced by `__tests__/colors.test.ts`).
 */
module.exports = {
  /** Filled controls, same in both schemes. `contrast` is the text on top of it. */
  primary: { DEFAULT: '#15803D', contrast: '#FFFFFF' },
  /** Brand color for text and icons placed directly on a surface. */
  tint: { DEFAULT: '#15803D', dark: '#4ADE80' },
  secondary: { DEFAULT: '#E5E7EB', dark: '#374151' },
  surface: { DEFAULT: '#FFFFFF', dark: '#111827' },
  card: { DEFAULT: '#F3F4F6', dark: '#1F2937' },
  content: { DEFAULT: '#111827', dark: '#F3F4F6' },
  muted: { DEFAULT: '#4B5563', dark: '#9CA3AF' },
  danger: { DEFAULT: '#B91C1C', dark: '#F87171' },
  border: { DEFAULT: '#6B7280', dark: '#6B7280' },
};
