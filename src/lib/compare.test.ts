import { describe, expect, it } from 'vitest';
import { MAX_COMPARE, commonMonths, parseCompare, sharedItems } from './compare';

describe('parseCompare', () => {
  const valid = ['a', 'b', 'c', 'd'];
  it('keeps valid, unique ids from comma lists or repeated params', () => {
    expect(parseCompare('a,b,a,zzz', valid).ids).toEqual(['a', 'b']);
    expect(parseCompare(['c', 'd'], valid).ids).toEqual(['c', 'd']);
  });
  it('caps the selection and reports what was dropped', () => {
    const r = parseCompare('a,b,c,d', valid);
    expect(r.ids).toHaveLength(MAX_COMPARE);
    expect(r.dropped).toBe(1);
  });
  it('handles nothing', () => expect(parseCompare(undefined, valid)).toEqual({ ids: [], dropped: 0 }));
});

describe('commonMonths', () => {
  it('intersects recorded seasons and ignores unrecorded places', () => {
    expect(commonMonths([[1, 2, 3], [2, 3, 4], []])).toEqual({ months: [2, 3], recorded: 2, total: 3 });
  });
  it('returns nothing when no season is recorded', () => {
    expect(commonMonths([[], []])).toEqual({ months: [], recorded: 0, total: 2 });
  });
});

describe('sharedItems', () => {
  it('needs two lists and returns the overlap', () => {
    expect(sharedItems([['a']])).toEqual([]);
    expect(sharedItems([['a', 'b'], ['b', 'c'], ['b']])).toEqual(['b']);
  });
});
