export type SearchKind = 'journey' | 'destination' | 'theme' | 'page';
export type SearchEntry = {
  id: string;
  kind: SearchKind;
  title: string;
  url: string;
  summary: string;
  keywords: string[];
};
export type SearchHit = { entry: SearchEntry; score: number };

export const normalise = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

const STOP = new Set(['the', 'a', 'an', 'of', 'in', 'to', 'and', 'for', 'with', 'on', 'sri', 'lanka']);
export const MAX_QUERY = 80;

export function tokens(q: string): string[] {
  const all = normalise(q.slice(0, MAX_QUERY)).split(' ').filter(Boolean);
  const kept = all.filter((t) => !STOP.has(t));
  return kept.length ? kept : all;
}

const wordStart = (hay: string, t: string) => ` ${hay}`.includes(` ${t}`);

function tokenScore(title: string, keywords: string, text: string, t: string): number {
  const short = t.length < 3;
  if (wordStart(title, t)) return 6;
  if (!short && title.includes(t)) return 4;
  if (wordStart(keywords, t)) return 4;
  if (!short && keywords.includes(t)) return 3;
  if (wordStart(text, t)) return 1;
  return 0;
}

/** Every word must match somewhere. Title beats keywords beats summary. Needs at least two characters. */
export function search(entries: readonly SearchEntry[], q: string, limit = 30): SearchHit[] {
  const toks = tokens(q);
  if (toks.join('').length < 2) return [];
  const phrase = normalise(q.slice(0, MAX_QUERY));
  const hits: SearchHit[] = [];
  for (const entry of entries) {
    const title = normalise(entry.title);
    const keywords = normalise(entry.keywords.join(' '));
    const text = normalise(entry.summary);
    let score = 0;
    let ok = true;
    for (const t of toks) {
      const s = tokenScore(title, keywords, text, t);
      if (!s) { ok = false; break; }
      score += s;
    }
    if (!ok) continue;
    if (title === phrase) score += 10;
    else if (title.includes(phrase)) score += 4;
    hits.push({ entry, score });
  }
  return hits
    .sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title, 'en-GB'))
    .slice(0, limit);
}

const MONTH_WORDS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

/** If the query names a month, returns 1–12 so the page can point to the best-time guide. */
export function monthIntent(q: string): number | null {
  for (const t of normalise(q.slice(0, MAX_QUERY)).split(' ')) {
    const i = MONTH_WORDS.indexOf(t);
    if (i >= 0) return i + 1;
  }
  return null;
}
