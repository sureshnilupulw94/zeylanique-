import { describe, expect, it } from 'vitest';
import { monthIntent, normalise, search, tokens, type SearchEntry } from './search';

const e = (id: string, title: string, summary = '', keywords: string[] = []): SearchEntry => ({
  id, kind: 'page', title, url: `/${id}`, summary, keywords,
});
const entries = [
  e('ella', 'Ella', 'Hill country village near a famous stone railway bridge', ['tea', 'rail']),
  e('tea', 'Highland Terroir', 'A journey through tea country', ['Ella', 'Kandy']),
  e('galle', 'Galle Fort', 'Ramparts by the sea', ['colonial']),
  e('cafe', 'Café culture', 'Coffee and conversation'),
];

describe('normalise', () => {
  it('lowercases, strips accents and punctuation', () => expect(normalise('  Café,  CULTURE! ')).toBe('cafe culture'));
});

describe('tokens', () => {
  it('drops filler words but keeps a query made only of them', () => {
    expect(tokens('the tea of Sri Lanka')).toEqual(['tea']);
    expect(tokens('sri lanka')).toEqual(['sri', 'lanka']);
  });
});

describe('search', () => {
  it('returns nothing for empty or one-character queries', () => {
    expect(search(entries, '')).toEqual([]);
    expect(search(entries, 'e')).toEqual([]);
  });
  it('ranks a title match above a keyword match', () => {
    expect(search(entries, 'ella').map((h) => h.entry.id)).toEqual(['ella', 'tea']);
  });
  it('requires every word to match', () => {
    expect(search(entries, 'galle tea')).toEqual([]);
    expect(search(entries, 'galle fort').map((h) => h.entry.id)).toEqual(['galle']);
  });
  it('ignores accents', () => expect(search(entries, 'cafe')[0].entry.id).toBe('cafe'));
  it('never throws on odd input', () => {
    expect(() => search(entries, '((( ***')).not.toThrow();
    expect(search(entries, 'x'.repeat(500))).toEqual([]);
  });
});

describe('monthIntent', () => {
  it('finds a month name', () => {
    expect(monthIntent('best in March')).toBe(3);
    expect(monthIntent('tea')).toBeNull();
  });
});
