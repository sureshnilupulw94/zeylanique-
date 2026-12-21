import { describe, expect, it } from 'vitest';
import { countByMonth, parseMonth, splitBySeason } from './seasons';

describe('parseMonth', () => {
  it('accepts 1–12 only', () => {
    expect(parseMonth('3')).toBe(3);
    expect(parseMonth(['12', '1'])).toBe(12);
    for (const bad of [undefined, '', '0', '13', 'abc', '3.5', '-1', '03x']) expect(parseMonth(bad)).toBeNull();
  });
});

describe('countByMonth', () => {
  it('counts places per month', () => {
    const c = countByMonth([{ months: [1, 2] }, { months: [2] }, { months: [] }]);
    expect(c).toHaveLength(12);
    expect(c.slice(0, 3)).toEqual([1, 2, 0]);
  });
});

describe('splitBySeason', () => {
  it('separates in-season, out-of-season and unrecorded without dropping any', () => {
    const rows = [{ seasonal: true }, { seasonal: false }, { seasonal: null }, { seasonal: true }];
    const g = splitBySeason(rows);
    expect([g.inSeason.length, g.outOfSeason.length, g.unrecorded.length]).toEqual([2, 1, 1]);
  });
});
