# Offline-first with TanStack Query

The template does not ship offline persistence (no extra dependencies). This guide shows how to add it. Server state stays in TanStack Query; do not copy it into Zustand.

## 1. Install

```bash
npx expo install @react-native-async-storage/async-storage
npm install @tanstack/react-query-persist-client @tanstack/query-async-storage-persister
```

Cached server data is non-sensitive, so AsyncStorage is acceptable here. **Never persist tokens this way**; they stay in `expo-secure-store` ([ADR 0006](adr/0006-secure-store-for-tokens.md)). Do not persist queries that contain PII unless you encrypt them.

## 2. Persist the query cache

Replace `QueryClientProvider` in `app/_layout.tsx`:

```tsx
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import AsyncStorage from '@react-native-async-storage/async-storage';

const persister = createAsyncStoragePersister({ storage: AsyncStorage });

<PersistQueryClientProvider
  client={queryClient}
  persistOptions={{ persister, maxAge: 1000 * 60 * 60 * 24, buster: '1' }}
>
```

Set `gcTime` in `src/shared/lib/query-client.ts` to at least `maxAge` (the default is 5 minutes, which would discard restored data). Bump `buster` when cached shapes change.

## 3. Online status

Wire `onlineManager` to a connectivity source (for example `expo-network`) so queries pause offline and refetch on reconnect:

```ts
import { onlineManager } from '@tanstack/react-query';
import * as Network from 'expo-network';

onlineManager.setEventListener((setOnline) => {
  const sub = Network.addNetworkStateListener((s) => setOnline(!!s.isConnected));
  return () => sub.remove();
});
```

Put this in `src/shared/lib/` and import it once from the root layout.

## 4. Offline mutations

Give mutations a `mutationKey` and register defaults with `queryClient.setMutationDefaults` so paused mutations can resume after a restart, then call `queryClient.resumePausedMutations()` in `onSuccess` of the persist provider. Use optimistic updates (`onMutate` / `onError` rollback) for responsive UI.

## 5. Testing

Test the API layer and hooks with the network mocked; assert loading, error and cached states. Use `write-tests`.
