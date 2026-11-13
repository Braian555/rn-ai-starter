---
name: add-api-endpoint
description: Add a typed API endpoint with zod validation, a query-key factory and TanStack Query hooks (query or mutation). Use when the user needs to fetch, create, update or delete remote data.
---

# Add API endpoint

## Steps
1. In `src/features/<feature>/api/schemas.ts`, define zod schemas for request and response; export inferred types.
2. In `src/features/<feature>/api/<feature>-api.ts`, add a function using the shared client `apiClient` from `@/shared/lib/api-client` (do not call `fetch` directly):
   ```ts
   export async function getThing(id: string): Promise<Thing> {
     const data = await apiClient.get(`/things/${id}`);
     return thingSchema.parse(data);
   }
   ```
3. In `api/keys.ts`, add keys to the factory:
   ```ts
   export const thingKeys = {
     all: ['things'] as const,
     detail: (id: string) => [...thingKeys.all, id] as const,
   };
   ```
4. In `hooks/`, wrap with `useQuery` / `useMutation`. Mutations must `invalidateQueries` (or update cache) for affected keys; consider optimistic updates for snappy UX.
5. Base URLs come from `src/shared/config` (`EXPO_PUBLIC_API_URL`); never hard-code.
6. Add tests mocking the API function (and one parsing test for malformed responses).
7. Run `npm run check`.

## Rules
- Parse every response with zod; surface typed errors.
- Don't copy server data into Zustand.
- Auth tokens are attached by the client from `expo-secure-store`; never log them.
