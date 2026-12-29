# Adding features

A walkthrough using a hypothetical `habits` feature. You can do it by hand or ask an agent: *"Use the new-feature skill to add a habits feature."*

## 1. Create the structure

```
src/features/habits/
  index.ts
  components/
  hooks/
  api/
  store/
  __tests__/
```

## 2. Schemas and API

`src/features/habits/api/schemas.ts`

```ts
import { z } from 'zod';

export const habitSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  streak: z.number().int().nonnegative(),
});
export type Habit = z.infer<typeof habitSchema>;
```

`src/features/habits/api/keys.ts`

```ts
export const habitKeys = {
  all: ['habits'] as const,
  detail: (id: string) => [...habitKeys.all, id] as const,
};
```

`src/features/habits/api/habits-api.ts`

```ts
import { apiClient } from '@/shared/lib/api-client';
import { z } from 'zod';
import { habitSchema, type Habit } from './schemas';

export async function listHabits(): Promise<Habit[]> {
  return z.array(habitSchema).parse(await apiClient.get('/habits'));
}
```

## 3. Hooks

```ts
// src/features/habits/hooks/use-habits.ts
import { useQuery } from '@tanstack/react-query';
import { listHabits } from '../api/habits.api';
import { habitKeys } from '../api/keys';

export const useHabits = () => useQuery({ queryKey: habitKeys.all, queryFn: listHabits });
```

Client-only state (e.g. a selected filter) goes in `store/` as a Zustand slice.

## 4. UI

Create `components/habits-screen.tsx` with loading/empty/error states, NativeWind styles and `t('habits.*')` strings. Reuse `src/shared/ui` primitives.

## 5. Route

```tsx
// app/(tabs)/habits.tsx
import { HabitsScreen } from '@/features/habits';
export default function HabitsRoute() {
  return <HabitsScreen />;
}
```

Register the tab, with its title and icon, in `app/(tabs)/_layout.tsx`.

## 6. i18n

Add `habits.*` keys to every file in `src/shared/i18n/locales/` (`en.ts`, `pt.ts`).

## 7. Tests

Add tests in `src/features/habits/__tests__/` (component states, hook with a fresh `QueryClient`, API parsing). Add a Maestro flow in `.maestro/` for critical journeys.

## 8. Verify

```bash
npm run check
```

## Removing the example `posts` feature

`src/features/posts` is a reference for a list/detail backed by a real public API (JSONPlaceholder). Nothing else imports it, so to remove it:

1. Delete `src/features/posts/` and `app/(tabs)/posts/`.
2. Delete the `posts` entry in `app/(tabs)/_layout.tsx`.
3. Delete the `posts` block in each file of `src/shared/i18n/locales/`.
4. Run `npm run check`.

## Checklist

- [ ] Public API exposed via `index.ts`; no imports from other features' internals
- [ ] Server data in TanStack Query, client state in Zustand
- [ ] Responses validated with zod
- [ ] Strings localized in all locales; dark mode checked
- [ ] Tests added; `npm run check` green
