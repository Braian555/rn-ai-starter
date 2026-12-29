jest.mock('expo-secure-store', () => {
  const store = new Map<string, string>();
  return {
    getItem: jest.fn((k: string) => store.get(k) ?? null),
    setItem: jest.fn((k: string, v: string) => void store.set(k, v)),
    getItemAsync: jest.fn(async (k: string) => store.get(k) ?? null),
    setItemAsync: jest.fn(async (k: string, v: string) => void store.set(k, v)),
    deleteItemAsync: jest.fn(async (k: string) => void store.delete(k)),
  };
});

jest.mock('expo-localization', () => ({
  getLocales: () => [{ languageCode: 'en', languageTag: 'en-US' }],
}));

/**
 * Tests never reach the network. Rejecting is not enough: `apiClient` turns the rejection into an
 * `ApiError`, which a test of an error state would accept. So the test itself fails afterwards.
 */
const unmockedRequests: string[] = [];

global.fetch = async (input) => {
  const url = input instanceof Request ? input.url : String(input);
  unmockedRequests.push(url);
  throw new Error(`Unmocked fetch in a test: ${url}`);
};

afterEach(() => {
  const urls = unmockedRequests.splice(0);
  if (urls.length > 0) {
    throw new Error(`Unmocked fetch in a test. Mock the api module or fetch: ${urls.join(', ')}`);
  }
});
