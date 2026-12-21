import { destinations } from '@/data/destinations';
import { publishedJourneys, journeyStops } from '@/data/journeys';
import { SCENES, type SceneName } from '@/lib/scenes';

export type Place = {
  id: string;
  name: string;
  region: string | null;
  blurb: string;
  interests: string[];
  months: number[]; // 1–12, indicative
  nights: number | null; // suggested nights, a starting point only
  scene: SceneName;
};

/** ASSUMPTION: set to 0 if `bestMonths` in destinations.ts is zero-indexed (0 = January). */
const MONTH_BASE = 1;

/** Optional nicer labels. Anything missing falls back to a humanised id. */
const INTEREST_LABELS: Record<string, string> = {};

const str = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : null);
const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

export const humanise = (id: string) => {
  const t = id.replace(/[-_]+/g, ' ').trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};
export const interestLabel = (id: string) => INTEREST_LABELS[id] ?? humanise(id);

const RULES: [RegExp, SceneName][] = [
  [/herit|cultur|histor|ancient/, 'citadel'],
  [/tea|hill|high/, 'highlands'],
  [/rail|train/, 'arches'],
  [/fort|colonial/, 'fort'],
  [/coast|beach|sea|marine|whale|surf|dive/, 'shoreline'],
  [/wild|safari|nature|forest|bird/, 'forest'],
  [/spirit|ritual|ceremon|temple|well/, 'temple'],
];

function sceneFor(interests: string[], explicit: unknown): SceneName {
  if (typeof explicit === 'string' && (SCENES as readonly string[]).includes(explicit)) return explicit as SceneName;
  for (const i of interests) for (const [re, scene] of RULES) if (re.test(i.toLowerCase())) return scene;
  return 'highlands';
}

function toPlace(d: unknown): Place | null {
  const r = d as Record<string, unknown>;
  const id = str(r.id);
  const name = str(r.name) ?? str(r.title);
  if (!id || !name) return null;
  const interests = arr(r.interests).filter((x): x is string => typeof x === 'string');
  const months = arr(r.bestMonths)
    .map((m) => Number(m) - MONTH_BASE + 1)
    .filter((m) => Number.isInteger(m) && m >= 1 && m <= 12);
  const media = r.media as Record<string, unknown> | undefined;
  return {
    id, name,
    region: str(r.region),
    blurb: str(r.blurb) ?? '',
    interests, months,
    nights: num(r.nights),
    scene: sceneFor(interests, media?.scene),
  };
}

const raw: unknown[] = Array.isArray(destinations) ? destinations : Object.values(destinations as object);
export const places: Place[] = raw.map(toPlace).filter((p): p is Place => p !== null);
export const placeById = (id: string) => places.find((p) => p.id === id) ?? null;

export const interestOptions = [...new Set(places.flatMap((p) => p.interests))]
  .map((id) => ({ id, label: interestLabel(id) }))
  .sort((a, b) => a.label.localeCompare(b.label, 'en-GB'));

/** ASSUMPTION: journeyStops(journey) returns that journey's destinations, each with an `id`. */
export function journeysVisiting(placeId: string) {
  return publishedJourneys
    .filter((j) => journeyStops(j).some((d) => str((d as unknown as { id?: unknown }).id) === placeId))
    .map((j) => ({ slug: String(j.slug), title: String((j as unknown as { title?: unknown }).title ?? j.slug) }));
}

export function similarPlaces(p: Place, limit = 3): Place[] {
  return places
    .filter((o) => o.id !== p.id)
    .map((o) => ({ o, n: o.interests.filter((i) => p.interests.includes(i)).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n)
    .slice(0, limit)
    .map((x) => x.o);
}

// === Stage 05 additions ===

export type JourneyLite = { slug: string; title: string; interests: string[] };

/** ASSUMPTION: journeys carry `interests` drawn from the same vocabulary as destinations. */
export const journeyList: JourneyLite[] = publishedJourneys.map((j) => {
  const r = j as unknown as Record<string, unknown>;
  return {
    slug: String(r.slug),
    title: str(r.title) ?? String(r.slug),
    interests: arr(r.interests).filter((x): x is string => typeof x === 'string'),
  };
});

// === Stage 06 additions ===

export type JourneyDetail = {
  slug: string;
  title: string;
  duration: string | null;
  price: string;
  priceNote: string | null;
  interests: string[];
  stops: Place[];
};

function priceOf(v: unknown): { label: string; note: string | null } {
  const p = (v ?? {}) as Record<string, unknown>;
  const amount = num(p.amount);
  if (amount === null) return { label: 'Price on request', note: null };
  const basis = str(p.basis);
  return {
    label: `From $${amount.toLocaleString('en-GB')}${basis ? ` ${basis}` : ''}`,
    note: p.verified === true ? null : 'Guide price, to be confirmed in your proposal',
  };
}

/** ASSUMPTIONS: journeys may carry `duration`, or `days` and `nights`; `journeyStops(j)` returns destinations with ids. */
export const journeyDetails: JourneyDetail[] = publishedJourneys.map((j) => {
  const r = j as unknown as Record<string, unknown>;
  const days = num(r.days);
  const nights = num(r.nights);
  const price = priceOf(r.price);
  return {
    slug: String(r.slug),
    title: str(r.title) ?? String(r.slug),
    duration: str(r.duration) ?? (days !== null && nights !== null ? `${days} days / ${nights} nights` : null),
    price: price.label,
    priceNote: price.note,
    interests: arr(r.interests).filter((x): x is string => typeof x === 'string'),
    stops: journeyStops(j)
      .map((d) => placeById(str((d as unknown as { id?: unknown }).id) ?? ''))
      .filter((p): p is Place => p !== null),
  };
});
