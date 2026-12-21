export type ItineraryDay = {
  day: number;
  title: string;
  /** Main place for the day. Linked to its destination page when a destination has this name. */
  place: string | null;
  text: string;
  moments: string[];
  /** Town where the night is spent (never a hotel). Null on the departure day. */
  overnight: string | null;
};

export type Itinerary = {
  /** Journey slug. */
  journey: string;
  nights: number;
  /** Signature moments as published on the existing site. */
  highlights: string[];
  days: ItineraryDay[];
  /** false = mock/draft outline. */
  reviewed: boolean;
};

export function itineraryVisible(
  it: Pick<Itinerary, 'reviewed'>,
  opts: { production: boolean; showDrafts: boolean },
): boolean {
  return it.reviewed || !opts.production || opts.showDrafts;
}

const BANNED: [RegExp, string][] = [
  [/\b(km|kms|kilomet(?:re|er)s?|miles?|hours?|hrs?|minutes?|mins?)\b/i, 'a distance or travel time'],
  [/[$£€]/, 'a price'],
  [/guarantee/i, 'a guarantee'],
];

/** Returns a list of problems. Empty means the itinerary is structurally sound. */
export function validateItinerary(it: Itinerary): string[] {
  const out: string[] = [];
  if (it.days.length !== it.nights + 1) out.push(`${it.journey}: ${it.days.length} days but ${it.nights} nights`);
  it.days.forEach((d, i) => {
    const last = i === it.days.length - 1;
    if (d.day !== i + 1) out.push(`${it.journey}: day ${i + 1} is numbered ${d.day}`);
    if (last && d.overnight !== null) out.push(`${it.journey}: the last day should have no overnight`);
    if (!last && !d.overnight) out.push(`${it.journey}: day ${d.day} has no overnight`);
    const text = [d.title, d.text, ...d.moments].join(' ');
    for (const [re, what] of BANNED) if (re.test(text)) out.push(`${it.journey}: day ${d.day} mentions ${what}`);
  });
  return out;
}

/** Consecutive nights in the same town, merged. */
export function overnightStays(days: readonly ItineraryDay[]): { place: string; nights: number }[] {
  const out: { place: string; nights: number }[] = [];
  for (const d of days) {
    if (!d.overnight) continue;
    const last = out[out.length - 1];
    if (last && last.place === d.overnight) last.nights += 1;
    else out.push({ place: d.overnight, nights: 1 });
  }
  return out;
}

const norm = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

/** Exact name first; otherwise a single unambiguous prefix match ("Yala" → "Yala National Park"). */
export function findPlaceByName<T extends { id: string; name: string }>(all: readonly T[], name: string | null): T | null {
  if (!name) return null;
  const n = norm(name);
  if (!n) return null;
  const exact = all.find((p) => norm(p.name) === n);
  if (exact) return exact;
  const near = all.filter((p) => {
    const pn = norm(p.name);
    return pn.startsWith(`${n} `) || n.startsWith(`${pn} `);
  });
  return near.length === 1 ? near[0] : null;
}
