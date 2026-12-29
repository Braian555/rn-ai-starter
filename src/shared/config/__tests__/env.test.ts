import { parseEnv } from '../env';

describe('parseEnv', () => {
  it('uses the default API URL when the variable is not set', () => {
    expect(parseEnv({})).toEqual({ apiUrl: 'https://api.example.com' });
  });

  it('accepts an https URL', () => {
    expect(parseEnv({ EXPO_PUBLIC_API_URL: 'https://api.acme.com/v1' }, false)).toEqual({
      apiUrl: 'https://api.acme.com/v1',
    });
  });

  it('accepts http only in development', () => {
    const raw = { EXPO_PUBLIC_API_URL: 'http://localhost:3000' };
    expect(parseEnv(raw, true)).toEqual({ apiUrl: 'http://localhost:3000' });
    expect(() => parseEnv(raw, false)).toThrow('EXPO_PUBLIC_API_URL: must be an https URL');
  });

  it.each(['', 'not-a-url', 'ftp://acme.com'])('rejects %p and names the variable', (value) => {
    expect(() => parseEnv({ EXPO_PUBLIC_API_URL: value }, true)).toThrow(
      'EXPO_PUBLIC_API_URL: must be an http(s) URL',
    );
  });
});
