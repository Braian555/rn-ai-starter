import { cn } from '../cn';

describe('cn', () => {
  it('joins truthy values only', () => {
    expect(cn('a', false, undefined, 'b')).toBe('a b');
  });
});
