/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        primary: '#208AEF',
        surface: { DEFAULT: '#FFFFFF', dark: '#111827' },
        muted: { DEFAULT: '#6B7280', dark: '#9CA3AF' },
      },
    },
  },
  plugins: [],
};
