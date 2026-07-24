import { describe, it, expect } from 'vitest';
import { cn } from '@/lib/utils';

describe('cn', () => {
  it('joins strings', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('drops falsy', () => {
    expect(cn('a', undefined, null, false, '', 'b')).toBe('a b');
  });

  it('merges conflicting tailwind utilities', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4');
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
  });

  it('accepts arrays', () => {
    expect(cn(['a', 'b'], 'c')).toBe('a b c');
  });
});
