const { defineConfig, globalIgnores } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettier = require('eslint-plugin-prettier/recommended');

// Architecture boundaries (docs/architecture.md, "Dependency rules").
const featureInternals = {
  regex: '^@/features/[^/]+/.',
  message:
    "Import other features through their public index: '@/features/<feature>'. Inside the same feature, use a relative path.",
};
const sharedToFeatures = {
  regex: '^(@/|(\\.\\./)+)features(/|$)',
  message: 'src/shared must not import from src/features.',
};

/** Blocks relative paths with `levels` or more `../`, which would leave the feature folder. */
const leavesFeature = (levels) => ({
  regex: `^(\\.\\./){${levels},}`,
  message:
    "This path leaves the feature folder. Use '@/shared/...' or another feature's public index: '@/features/<feature>'.",
});

const restrictImports = (files, ...patterns) => ({
  files,
  rules: { 'no-restricted-imports': ['error', { patterns }] },
});

module.exports = defineConfig([
  globalIgnores(['dist/*', '.expo/*', 'coverage/*', 'node_modules/*', 'expo-env.d.ts']),
  expoConfig,
  prettier,
  {
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
    },
  },
  restrictImports(['app/**/*.{ts,tsx}'], featureInternals),
  restrictImports(['src/shared/**/*.{js,ts,tsx}'], sharedToFeatures),
  // One entry per folder depth: the deeper the file, the more `../` it can use safely.
  restrictImports(['src/features/*/*.{ts,tsx}'], featureInternals, leavesFeature(1)),
  restrictImports(['src/features/*/*/*.{ts,tsx}'], featureInternals, leavesFeature(2)),
  restrictImports(['src/features/*/*/*/**/*.{ts,tsx}'], featureInternals, leavesFeature(3)),
]);
