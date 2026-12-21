export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
] as const;

export const PARTIES = [
  { id: 'solo', label: 'Travelling solo', short: 'Solo' },
  { id: 'couple', label: 'As a couple', short: 'Couple' },
  { id: 'family', label: 'With family', short: 'Family' },
  { id: 'friends', label: 'With friends', short: 'Friends' },
  { id: 'group', label: 'A larger group', short: 'Group' },
] as const;

export const LENGTHS = [
  { id: 'week', label: 'Up to a week' },
  { id: 'ten', label: 'About ten days' },
  { id: 'fortnight', label: 'About two weeks' },
  { id: 'longer', label: 'Longer than two weeks' },
  { id: 'unsure', label: 'Not sure yet' },
] as const;

export const PACES = [
  { id: 'unhurried', label: 'Unhurried', hint: 'Fewer moves, longer stays, room to do nothing.' },
  { id: 'balanced', label: 'Balanced', hint: 'A steady rhythm of discovery and rest.' },
  { id: 'full', label: 'Full', hint: 'As much as is sensible to see.' },
] as const;

export const STAYS = [
  { id: 'historic', label: 'Historic and characterful' },
  { id: 'design', label: 'Quiet and design-led' },
  { id: 'nature', label: 'Close to nature' },
  { id: 'private', label: 'A private villa or house' },
  { id: 'open', label: 'Open to suggestion' },
] as const;

type IdOf<T extends readonly { id: string }[]> = T[number]['id'];
const ids = <T extends readonly { id: string }[]>(a: T) => a.map((x) => x.id) as IdOf<T>[];

export type Brief = {
  party: IdOf<typeof PARTIES> | null;
  adults: number;
  children: number;
  month: number | null; // 1–12
  flexibleDates: boolean;
  length: IdOf<typeof LENGTHS> | null;
  interests: string[];
  pace: IdOf<typeof PACES> | null;
  stays: IdOf<typeof STAYS>[];
  places: string[];
};

export const emptyBrief: Brief = {
  party: null, adults: 2, children: 0, month: null, flexibleDates: false,
  length: null, interests: [], pace: null, stays: [], places: [],
};

const int = (v: unknown, min: number, max: number, fallback: number) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(max, Math.max(min, Math.trunc(v))) : fallback;
const oneOf = <T extends string>(v: unknown, allowed: readonly T[]): T | null =>
  typeof v === 'string' && (allowed as readonly string[]).includes(v) ? (v as T) : null;
const many = <T extends string>(v: unknown, allowed: readonly T[]): T[] =>
  Array.isArray(v)
    ? [...new Set(v.filter((x): x is T => typeof x === 'string' && (allowed as readonly string[]).includes(x)))]
    : [];

/** Tolerant parser for anything read from storage. Never trust it. */
export function sanitiseBrief(
  raw: unknown,
  valid: { interests: readonly string[]; places: readonly string[] },
): Brief {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const month = typeof r.month === 'number' && Number.isInteger(r.month) && r.month >= 1 && r.month <= 12 ? r.month : null;
  return {
    party: oneOf(r.party, ids(PARTIES)),
    adults: int(r.adults, 1, 20, 2),
    children: int(r.children, 0, 10, 0),
    month,
    flexibleDates: r.flexibleDates === true,
    length: oneOf(r.length, ids(LENGTHS)),
    interests: many(r.interests, valid.interests),
    pace: oneOf(r.pace, ids(PACES)),
    stays: many(r.stays, ids(STAYS)),
    places: many(r.places, valid.places),
  };
}

/** Contiguous runs of months, treating December→January as adjacent. */
export function monthRuns(months: number[]): number[][] {
  const set = new Set(months.filter((m) => Number.isInteger(m) && m >= 1 && m <= 12));
  if (set.size === 0) return [];
  if (set.size === 12) return [Array.from({ length: 12 }, (_, i) => i + 1)];
  const runs: number[][] = [];
  for (let m = 1; m <= 12; m++) {
    if (set.has(m) && !set.has(m === 1 ? 12 : m - 1)) {
      const run = [m];
      let c = m;
      for (;;) {
        c = c === 12 ? 1 : c + 1;
        if (!set.has(c)) break;
        run.push(c);
      }
      runs.push(run);
    }
  }
  return runs;
}

export function monthsLabel(months: number[]): string | null {
  const runs = monthRuns(months);
  if (runs.length === 0) return null;
  if (runs[0].length === 12) return 'All year';
  const parts = runs.map((run) => {
    const a = MONTHS[run[0] - 1];
    const b = MONTHS[run[run.length - 1] - 1];
    return run.length === 1 ? a : run.length === 2 ? `${a} and ${b}` : `${a} to ${b}`;
  });
  return parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
}

export type PlaceLike = { id: string; name: string; interests: string[]; months: number[] };

/** Ranks places by interest overlap, then season. Month never excludes anything. */
export function suggestPlaces<T extends PlaceLike>(
  all: readonly T[],
  prefs: { interests: string[]; month: number | null },
) {
  return all
    .map((place, index) => {
      const matches = place.interests.filter((i) => prefs.interests.includes(i));
      const seasonal = prefs.month === null || place.months.length === 0 ? null : place.months.includes(prefs.month);
      return { place, matches, seasonal, index, score: matches.length * 2 + (seasonal ? 1 : 0) };
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(({ place, matches, seasonal }) => ({ place, matches, seasonal }));
}

export type Labels = { interest: (id: string) => string; place: (id: string) => string };

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** One row per step. `step` is the index of the step that edits it. */
export function summarise(b: Brief, l: Labels): { step: number; label: string; value: string | null }[] {
  const party = PARTIES.find((p) => p.id === b.party)?.short;
  const people = [plural(b.adults, 'adult', 'adults'), b.children ? plural(b.children, 'child', 'children') : null];
  const when = [b.month ? MONTHS[b.month - 1] : null, b.flexibleDates ? 'dates flexible' : null].filter(Boolean).join(', ');
  const list = (xs: string[]) => (xs.length ? xs.join(', ') : null);
  return [
    { step: 0, label: 'Travelling', value: [party, ...people].filter(Boolean).join(', ') },
    { step: 1, label: 'When', value: when ? cap(when) : null },
    { step: 1, label: 'Length', value: LENGTHS.find((x) => x.id === b.length)?.label ?? null },
    { step: 2, label: 'Interests', value: list(b.interests.map(l.interest)) },
    { step: 3, label: 'Pace', value: PACES.find((x) => x.id === b.pace)?.label ?? null },
    { step: 4, label: 'Stays', value: list(b.stays.map((id) => STAYS.find((x) => x.id === id)?.label ?? id)) },
    { step: 5, label: 'Places of interest', value: list(b.places.map(l.place)) },
  ];
}

export function briefToMessage(b: Brief, l: Labels): string {
  const rows = summarise(b, l).filter((r) => r.value);
  return ['Journey brief (from the journey designer)', ...rows.map((r) => `${r.label}: ${r.value}`)].join('\n');
}
