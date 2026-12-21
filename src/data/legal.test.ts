import { describe, expect, it } from 'vitest';
import { formatUpdated } from './legal';

describe('formatUpdated', () => {
  it('formats a valid date in British style', () => {
    expect(formatUpdated('2025-03-01')).toBe('1 March 2025');
  });
  it('rejects missing, malformed and impossible dates', () => {
    expect(formatUpdated(null)).toBeNull();
    expect(formatUpdated('01/03/2025')).toBeNull();
    expect(formatUpdated('2025-02-30')).toBeNull();
  });
});
