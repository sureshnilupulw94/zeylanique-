import { describe, expect, it } from 'vitest';
import { briefToMessage, emptyBrief, monthsLabel, sanitiseBrief, suggestPlaces } from './designer';

const valid = { interests: ['culture', 'tea'], places: ['kandy', 'ella'] };
const labels = { interest: (id: string) => id, place: (id: string) => id.toUpperCase() };

describe('monthsLabel', () => {
  it('handles runs across the year end', () => expect(monthsLabel([11, 12, 1, 2, 3])).toBe('November to March'));
  it('handles pairs, singles and gaps', () => {
    expect(monthsLabel([7, 8])).toBe('July and August');
    expect(monthsLabel([4])).toBe('April');
    expect(monthsLabel([1, 2, 3, 7, 8, 9])).toBe('January to March and July to September');
  });
  it('handles empty and all-year', () => {
    expect(monthsLabel([])).toBeNull();
    expect(monthsLabel([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12])).toBe('All year');
  });
});

describe('sanitiseBrief', () => {
  it('falls back to defaults for junk', () => {
    expect(sanitiseBrief('junk', valid)).toEqual(emptyBrief);
    expect(sanitiseBrief(null, valid)).toEqual(emptyBrief);
  });
  it('clamps numbers and drops unknown ids', () => {
    const b = sanitiseBrief({ adults: 999, children: -4, month: 13, interests: ['tea', 'nope'], places: ['kandy', 'x'], pace: 'sprint' }, valid);
    expect(b.adults).toBe(20);
    expect(b.children).toBe(0);
    expect(b.month).toBeNull();
    expect(b.interests).toEqual(['tea']);
    expect(b.places).toEqual(['kandy']);
    expect(b.pace).toBeNull();
  });
});

describe('suggestPlaces', () => {
  const all = [
    { id: 'a', name: 'A', interests: ['tea'], months: [1, 2] },
    { id: 'b', name: 'B', interests: ['culture', 'tea'], months: [7] },
    { id: 'c', name: 'C', interests: [], months: [] },
  ];
  it('ranks by interest overlap first', () => {
    expect(suggestPlaces(all, { interests: ['culture', 'tea'], month: null }).map((r) => r.place.id)).toEqual(['b', 'a', 'c']);
  });
  it('never excludes on month', () => {
    const r = suggestPlaces(all, { interests: [], month: 1 });
    expect(r).toHaveLength(3);
    expect(r.find((x) => x.place.id === 'b')?.seasonal).toBe(false);
    expect(r.find((x) => x.place.id === 'c')?.seasonal).toBeNull();
  });
});

describe('briefToMessage', () => {
  it('omits empty rows and lists chosen ones', () => {
    const msg = briefToMessage({ ...emptyBrief, party: 'couple', month: 3, flexibleDates: true, places: ['kandy'] }, labels);
    expect(msg).toContain('Travelling: Couple, 2 adults');
    expect(msg).toContain('When: March, dates flexible');
    expect(msg).toContain('Places of interest: KANDY');
    expect(msg).not.toContain('Pace');
  });
});
