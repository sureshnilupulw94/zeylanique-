import { describe, expect, it } from 'vitest';
import { itineraries } from '../data/itineraries';
import { findPlaceByName, itineraryVisible, overnightStays, validateItinerary, type Itinerary } from './itinerary';

describe('shipped itineraries', () => {
  for (const it of itineraries) {
    it(`${it.journey} is structurally sound and free of distances, times, prices and guarantees`, () => {
      expect(validateItinerary(it)).toEqual([]);
    });
  }
  it('covers the three signature journeys with their published lengths', () => {
    const nights = Object.fromEntries(itineraries.map((i) => [i.journey, i.nights]));
    expect(nights).toEqual({ 'the-living-kingdoms': 5, 'highland-terroir': 7, 'the-grand-island': 10 });
  });
});

describe('validateItinerary', () => {
  const base: Itinerary = {
    journey: 't', nights: 1, reviewed: false, highlights: [],
    days: [
      { day: 1, title: 'A', place: null, text: 'Fine.', moments: [], overnight: 'X' },
      { day: 2, title: 'B', place: null, text: 'Fine.', moments: [], overnight: null },
    ],
  };
  it('accepts a sound itinerary', () => expect(validateItinerary(base)).toEqual([]));
  it('flags invented travel times, prices and guarantees', () => {
    const bad = { ...base, days: [{ ...base.days[0], text: 'A two hour drive, from $50, sightings guaranteed.' }, base.days[1]] };
    expect(validateItinerary(bad)).toHaveLength(3);
  });
  it('flags miscounted days and an overnight on departure day', () => {
    expect(validateItinerary({ ...base, nights: 3 })).not.toEqual([]);
    expect(validateItinerary({ ...base, days: [base.days[0], { ...base.days[1], overnight: 'Y' }] })).not.toEqual([]);
  });
});

describe('overnightStays', () => {
  it('merges consecutive nights and skips the departure day', () => {
    const d = (overnight: string | null) => ({ day: 1, title: '', place: null, text: '', moments: [], overnight });
    expect(overnightStays([d('A'), d('A'), d('B'), d(null)])).toEqual([
      { place: 'A', nights: 2 },
      { place: 'B', nights: 1 },
    ]);
  });
});

describe('itineraryVisible', () => {
  it('hides drafts in production unless opted in', () => {
    expect(itineraryVisible({ reviewed: false }, { production: true, showDrafts: false })).toBe(false);
    expect(itineraryVisible({ reviewed: false }, { production: true, showDrafts: true })).toBe(true);
    expect(itineraryVisible({ reviewed: false }, { production: false, showDrafts: false })).toBe(true);
    expect(itineraryVisible({ reviewed: true }, { production: true, showDrafts: false })).toBe(true);
  });
});

describe('findPlaceByName', () => {
  const all = [{ id: 'y', name: 'Yala National Park' }, { id: 'g', name: 'Galle' }, { id: 'g2', name: 'Galle Face' }];
  it('matches exactly, then by a single unambiguous prefix', () => {
    expect(findPlaceByName(all, 'galle')?.id).toBe('g');
    expect(findPlaceByName(all, 'Yala')?.id).toBe('y');
  });
  it('returns null for unknown or missing names', () => {
    expect(findPlaceByName(all, 'Nowhere')).toBeNull();
    expect(findPlaceByName(all, null)).toBeNull();
  });
});
