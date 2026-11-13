# 0006. `expo-secure-store` for tokens

- Status: accepted
- Date: 2026-11-12

## Context and Problem Statement

Auth tokens are credentials. Storing them in plain storage exposes them to device backups and other apps on compromised devices.

## Decision Drivers

- Hardware-backed storage (iOS Keychain, Android Keystore)
- Minimal dependency footprint
- A single, auditable access point

## Considered Options

- `expo-secure-store` (`~58.0.x`)
- `@react-native-async-storage/async-storage`
- MMKV with an encryption key

## Decision Outcome

Chosen option: `expo-secure-store`, wrapped by `src/shared/lib/secure-storage.ts` (`get`/`set`/`remove`). The auth store persists the token under `auth.token` and restores it on launch (`restore()`), clearing it if validation fails. AsyncStorage is forbidden for tokens by the repo's security rules. Non-sensitive preferences may use other storage.

### Consequences

- Good, because tokens use the OS keystore and have one access point.
- Bad, because values are size-limited (~2 KB on some platforms) and the API is async-only, so it is not suited to large or bulk data.
- Bad, because the web target has no secure store equivalent; treat web as non-production for tokens or use httpOnly cookies from a real backend.
