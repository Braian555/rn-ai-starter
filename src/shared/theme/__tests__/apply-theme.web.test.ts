import { colorScheme } from 'nativewind';

import { applyTheme } from '../apply-theme.web';

const original = Object.getOwnPropertyDescriptor(window, 'matchMedia');
const listeners = new Set<() => void>();
const query = {
  matches: false,
  addEventListener: (_type: string, listener: () => void) => listeners.add(listener),
  removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
};

function changeSystemTheme(isDark: boolean) {
  query.matches = isDark;
  listeners.forEach((listener) => listener());
}

beforeEach(() => {
  query.matches = false;
  Object.defineProperty(window, 'matchMedia', { configurable: true, value: () => query });
});

afterEach(() => {
  applyTheme('light');
  if (original) Object.defineProperty(window, 'matchMedia', original);
  else Reflect.deleteProperty(window, 'matchMedia');
});

describe('applyTheme (web)', () => {
  it('resolves the system theme and follows its changes', () => {
    query.matches = true;
    applyTheme('system');
    expect(colorScheme.get()).toBe('dark');

    changeSystemTheme(false);
    expect(colorScheme.get()).toBe('light');
  });

  it('stops following the system after an explicit choice', () => {
    applyTheme('system');
    applyTheme('light');
    changeSystemTheme(true);
    expect(colorScheme.get()).toBe('light');
    expect(listeners.size).toBe(0);
  });
});
