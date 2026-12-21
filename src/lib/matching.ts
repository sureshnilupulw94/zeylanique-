import type { Interest, Journey } from '@/types';
import { destinationById } from '@/data/destinations';

export type DurationBucket = '3-5' | '6-8' | '9-12' | '13-16' | '17+';
const ORDER: DurationBucket[] = ['3-5', '6-8', '9-12', '13-16', '17+'];

export interface Prefs { interests: Interest[]; duration?: DurationBucket; month?: number }
export interface Match { journey: Journey; score: number; reasons: string[] }

export function bucketFor(days: number): DurationBucket {
  if (days <= 5) return '3-5';
  if (days <= 8) return '6-8';
  if (days <= 12) return '9-12';
  if (days <= 16) return '13-16';
  return '17+';
}

export function parseDuration(v?: string): DurationBucket | undefined {
  return ORDER.includes(v as DurationBucket) ? (v as DurationBucket) : undefined;
}

/** Share of a journey's stops that are typically at their best in `month` (indicative). */
export function seasonFit(j: Journey, month: number): number {
  const stops = j.stops.map(destinationById).filter(Boolean);
  if (!stops.length) return 0;
  return stops.filter((d) => d!.bestMonths.includes(month)).length / stops.length;
}

/**
 * Transparent ranking: +3 per matching interest, +2 for the same duration band, +1 for an adjacent band.
 * If interests are given, journeys with no overlap are excluded. Month never excludes; it is reported by seasonFit.
 */
export function rankJourneys(journeys: Journey[], prefs: Prefs): Match[] {
  const filtering = prefs.interests.length > 0 || !!prefs.duration;
  const matches: Match[] = [];
  for (const journey of journeys) {
    let score = 0; const reasons: string[] = [];
    const overlap = prefs.interests.filter((i) => journey.interests.includes(i));
    if (prefs.interests.length && !overlap.length) continue;
    if (overlap.length) { score += overlap.length * 3; reasons.push(`Matches your interest in ${overlap.join(', ')}`); }
    if (prefs.duration) {
      const gap = Math.abs(ORDER.indexOf(bucketFor(journey.days)) - ORDER.indexOf(prefs.duration));
      if (gap === 0) { score += 2; reasons.push(`${journey.days} days fits your preferred length`); }
      else if (gap === 1) { score += 1; reasons.push(`${journey.days} days is close to your preferred length`); }
      else if (!prefs.interests.length) continue;
    }
    if (filtering && score === 0) continue;
    matches.push({ journey, score, reasons });
  }
  return matches.sort((a, b) => b.score - a.score);
}
