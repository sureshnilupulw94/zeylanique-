import { describe, expect, it } from 'vitest';
import { journeys } from '@/data/journeys';
import { rankJourneys } from './matching';

describe('rankJourneys', () => {
  it('returns everything when no preferences are set', () => {
    expect(rankJourneys(journeys, { interests: [] })).toHaveLength(journeys.length);
  });
  it('ranks by interest overlap', () => {
    const r = rankJourneys(journeys, { interests: ['tea'] });
    expect(r.map((m) => m.journey.id)).toContain('highland-terroir');
    expect(r.every((m) => m.journey.interests.includes('tea'))).toBe(true);
  });
  it('returns nothing rather than arbitrary matches', () => {
    expect(rankJourneys(journeys, { interests: ['romance'] })).toHaveLength(0);
  });
});
