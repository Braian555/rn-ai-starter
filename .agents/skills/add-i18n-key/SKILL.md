---
name: add-i18n-key
description: Add or change translation keys with react-i18next and keep all locale files in sync, or add a new language. Use whenever a user-facing string is introduced or a new locale is requested.
---

# Add i18n key

## Steps
1. Locale files live in `src/shared/i18n/locales/<lng>.json` (e.g. `en.json`, `pt.json`). `en` is the source locale.
2. Add the key under a feature namespace using lowerCamelCase: `habits.emptyState.title`. Group by screen/component.
3. Add the **same key to every locale file**; never leave a locale missing a key.
4. Use in components: `const { t } = useTranslation(); t('habits.emptyState.title')`. Use interpolation (`{{count}}`) and plurals (`_one`, `_other`) instead of string concatenation.
5. Adding a language: create `<lng>.json` with all keys, register it in `src/shared/i18n/index.ts` resources and the language picker in settings.
6. Never translate technical identifiers or log messages.
7. Run `npm run check`; verify the UI in at least two locales.

## Rules
- No hard-coded user-facing text in components.
- Keep keys stable; rename with a project-wide search.
