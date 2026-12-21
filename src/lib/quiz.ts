import type { Brief } from './designer';
import type { SceneName } from './scenes';

export type PaceId = NonNullable<Brief['pace']>;

type Theme = {
  id: string;
  label: string;
  profile: string;
  blurb: string;
  scene: SceneName;
  /** Matched against your real interest ids. Keyword-based, so the result page lists what matched. */
  pattern: RegExp;
};

export const THEMES = [
  {
    id: 'heritage',
    label: 'Heritage and history',
    profile: 'The Quiet Historian',
    blurb: 'You are drawn to places with a past: ruined cities, old fortifications and someone who can explain what you are looking at. Your journey slows down at the ancient sites instead of racing past them.',
    scene: 'citadel',
    pattern: /herit|cultur|histor|ancient|(?:^|[^a-z])fort|colonial/,
  },
  {
    id: 'hills',
    label: 'Hill country and tea',
    profile: 'The Highland Wanderer',
    blurb: 'Cool air, long views and unhurried travel appeal to you, perhaps by train and with a stop at a working tea estate. Your journey favours the hills and the slower ways of reaching them.',
    scene: 'highlands',
    pattern: /(?:^|[^a-z])tea|hill|highland|(?:^|[^a-z])rail|train/,
  },
  {
    id: 'coast',
    label: 'Coast and sea',
    profile: 'The Shoreline Dreamer',
    blurb: 'You think best near water. Your journey leaves generous time by the sea, whether that means a quiet beach, a boat, or simply an unplanned afternoon.',
    scene: 'shoreline',
    pattern: /coast|beach|(?:^|[^a-z])sea|marine|whale|surf|dive/,
  },
  {
    id: 'wildlife',
    label: 'Wildlife and nature',
    profile: 'The Patient Observer',
    blurb: 'You would rise early to watch animals in their own habitat, and you understand that sightings are never promised. Your journey is built around respectful distance and good guides.',
    scene: 'forest',
    pattern: /wild|safari|nature|forest|bird/,
  },
  {
    id: 'wellness',
    label: 'Stillness and ceremony',
    profile: 'The Restorer',
    blurb: 'You want room to breathe. Your journey leaves space for quiet mornings, living ceremonies and nights under a wide sky, with fewer moves between places.',
    scene: 'temple',
    pattern: /spirit|ritual|ceremon|temple|wellness|retreat|quiet|stargaz/,
  },
] as const satisfies readonly Theme[];

export type ThemeId = (typeof THEMES)[number]['id'];
export const themeById = (id: ThemeId) => THEMES.find((t) => t.id === id)!;

export type Answer = {
  id: string;
  label: string;
  weights: Partial<Record<ThemeId, number>>;
  pace?: PaceId;
};
export type Question = { id: string; title: string; lead?: string; answers: Answer[] };

export const QUESTIONS: Question[] = [
  {
    id: 'morning',
    title: 'You have a free morning in a place you have never been. What do you do?',
    answers: [
      { id: 'ruins', label: 'Walk through old streets or ruins, ideally with someone who knows the stories', weights: { heritage: 2 } },
      { id: 'uphill', label: 'Head uphill for a long walk and a view', weights: { hills: 2 } },
      { id: 'water', label: 'Find the water: a quiet beach, a swim, a boat', weights: { coast: 2 } },
      { id: 'dawn', label: 'Rise early and look for wildlife', weights: { wildlife: 2 } },
      { id: 'slow', label: 'Take it slowly, with a long breakfast and some stillness', weights: { wellness: 2 } },
    ],
  },
  {
    id: 'route',
    title: 'Which way of getting between two places appeals most?',
    answers: [
      { id: 'train', label: 'A slow train through green hills', weights: { hills: 2 } },
      { id: 'coastal', label: 'A coastal road with the sea always in view', weights: { coast: 2 } },
      { id: 'open', label: 'An open vehicle at first light', weights: { wildlife: 2 } },
      { id: 'foot', label: 'On foot between historic or sacred sites', weights: { heritage: 2, wellness: 1 } },
      { id: 'quiet', label: 'A quiet drive with plenty of unhurried stops', weights: { wellness: 2, heritage: 1 } },
    ],
  },
  {
    id: 'understand',
    title: 'What would you like to understand better by the end of the trip?',
    answers: [
      { id: 'kings', label: 'How kings, traders and builders shaped the island', weights: { heritage: 2 } },
      { id: 'tea', label: 'How a cup of tea travels from hillside to table', weights: { hills: 2 } },
      { id: 'sea', label: 'How the sea shapes life along the coast', weights: { coast: 2 } },
      { id: 'habitat', label: 'How animals live in their own habitats', weights: { wildlife: 2 } },
      { id: 'self', label: 'How it feels when nothing is asked of you', weights: { wellness: 2 } },
    ],
  },
  {
    id: 'evening',
    title: 'How do you like your evenings?',
    answers: [
      { id: 'dinner', label: 'Dinner in a building with a long history', weights: { heritage: 2 } },
      { id: 'veranda', label: 'A veranda, cool air and a view over the hills', weights: { hills: 2 } },
      { id: 'sunset', label: 'Sunset on the shore', weights: { coast: 2 } },
      { id: 'early', label: 'An early night, ready to be out before the animals', weights: { wildlife: 1 } },
      { id: 'still', label: 'Candlelight, ceremony or a clear night sky', weights: { wellness: 2, heritage: 1 } },
    ],
  },
  {
    id: 'pace',
    title: 'How should the days feel?',
    lead: 'This shapes the suggested pace. It does not change your themes.',
    answers: [
      { id: 'unhurried', label: 'Unhurried: fewer moves, longer stays', weights: {}, pace: 'unhurried' },
      { id: 'balanced', label: 'Balanced: a steady rhythm of discovery and rest', weights: {}, pace: 'balanced' },
      { id: 'full', label: 'Full: as much as is sensible to see', weights: {}, pace: 'full' },
    ],
  },
  {
    id: 'bring-home',
    title: 'What would you most like to bring home?',
    answers: [
      { id: 'history', label: 'A deeper sense of history', weights: { heritage: 2 } },
      { id: 'estate', label: 'Memories of a morning on a tea estate', weights: { hills: 2 } },
      { id: 'salt', label: 'Sea-salt hair and a slower pulse', weights: { coast: 2 } },
      { id: 'moment', label: 'A rare moment you watched quietly', weights: { wildlife: 2 } },
      { id: 'calm', label: 'A calmer mind', weights: { wellness: 2 } },
    ],
  },
];

/** One entry per question: the chosen answer's index, or null if skipped. */
export type Choices = (number | null)[];
export const emptyChoices = (qs: readonly Question[] = QUESTIONS): Choices => qs.map(() => null);

/** Tolerant parser for stored answers. Never trust storage. */
export function sanitiseChoices(raw: unknown, qs: readonly Question[] = QUESTIONS): Choices {
  return qs.map((q, i) => {
    const v = Array.isArray(raw) ? raw[i] : null;
    return typeof v === 'number' && Number.isInteger(v) && v >= 0 && v < q.answers.length ? v : null;
  });
}

const themeInterests = (theme: Theme, interestIds: readonly string[]) =>
  interestIds.filter((id) => theme.pattern.test(id.toLowerCase()));

/** Themes that match at least one interest in the data. Others are ignored when scoring. */
export const activeThemeIds = (interestIds: readonly string[]): ThemeId[] =>
  THEMES.filter((t) => themeInterests(t, interestIds).length > 0).map((t) => t.id);

export function resolveInterests(themeIds: readonly ThemeId[], interestIds: readonly string[]): string[] {
  const out = new Set<string>();
  for (const id of themeIds) themeInterests(themeById(id), interestIds).forEach((i) => out.add(i));
  return [...out];
}

export type ThemeScore = { id: ThemeId; points: number; from: number };
export type QuizResult = { answered: number; ranked: ThemeScore[]; pace: PaceId | null };

/** Sums answer weights per theme. Ties keep the fixed order of THEMES. */
export function scoreQuiz(
  qs: readonly Question[],
  choices: Choices,
  active: readonly ThemeId[] = THEMES.map((t) => t.id),
): QuizResult {
  const totals = new Map<ThemeId, { points: number; from: number }>();
  let answered = 0;
  let pace: PaceId | null = null;
  for (let i = 0; i < qs.length; i++) {
    const idx = choices[i];
    const answer = typeof idx === 'number' ? qs[i].answers[idx] : undefined;
    if (!answer) continue;
    answered += 1;
    if (answer.pace) pace = answer.pace;
    for (const [id, w] of Object.entries(answer.weights) as [ThemeId, number][]) {
      if (!w || !active.includes(id)) continue;
      const cur = totals.get(id) ?? { points: 0, from: 0 };
      totals.set(id, { points: cur.points + w, from: cur.from + 1 });
    }
  }
  const ranked = THEMES.filter((t) => totals.has(t.id))
    .map((t) => ({ id: t.id as ThemeId, ...totals.get(t.id)! }))
    .sort((a, b) => b.points - a.points); // stable: ties keep THEMES order
  return { answered, ranked, pace };
}

/** Items sharing at least one interest, most shared first. Never invents a match. */
export function rankByOverlap<T extends { interests: string[] }>(items: readonly T[], interests: readonly string[]) {
  return items
    .map((item) => ({ item, shared: item.interests.filter((i) => interests.includes(i)) }))
    .filter((r) => r.shared.length > 0)
    .sort((a, b) => b.shared.length - a.shared.length);
}
