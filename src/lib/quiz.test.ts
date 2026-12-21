import { describe, expect, it } from 'vitest';
import {
  QUESTIONS, activeThemeIds, emptyChoices, rankByOverlap, resolveInterests, sanitiseChoices, scoreQuiz, type Question,
} from './quiz';

const qs: Question[] = [
  { id: 'a', title: 'A', answers: [{ id: 'x', label: 'X', weights: { coast: 2 } }, { id: 'y', label: 'Y', weights: { heritage: 2, wellness: 1 } }] },
  { id: 'b', title: 'B', answers: [{ id: 'z', label: 'Z', weights: { heritage: 2 }, pace: 'balanced' }] },
];

describe('scoreQuiz', () => {
  it('sums weights and counts contributing answers', () => {
    const r = scoreQuiz(qs, [1, 0]);
    expect(r.answered).toBe(2);
    expect(r.pace).toBe('balanced');
    expect(r.ranked[0]).toEqual({ id: 'heritage', points: 4, from: 2 });
    expect(r.ranked[1]).toEqual({ id: 'wellness', points: 1, from: 1 });
  });
  it('breaks ties by the fixed theme order, not by chance', () => {
    const r = scoreQuiz(qs, [0, 0]); // coast 2, heritage 2
    expect(r.ranked.map((t) => t.id)).toEqual(['heritage', 'coast']);
  });
  it('ignores themes that do not exist in the data', () => {
    const r = scoreQuiz(qs, [0, 0], ['coast']);
    expect(r.ranked.map((t) => t.id)).toEqual(['coast']);
  });
  it('handles skipped questions', () => {
    const r = scoreQuiz(qs, [null, null]);
    expect(r.answered).toBe(0);
    expect(r.ranked).toEqual([]);
    expect(r.pace).toBeNull();
  });
});

describe('sanitiseChoices', () => {
  it('falls back to nulls for junk, out-of-range and wrong length', () => {
    expect(sanitiseChoices('junk', qs)).toEqual([null, null]);
    expect(sanitiseChoices([9, 0, 5], qs)).toEqual([null, 0]);
    expect(sanitiseChoices([1.5, '0'], qs)).toEqual([null, null]);
  });
  it('produces one entry per question', () => {
    expect(emptyChoices()).toHaveLength(QUESTIONS.length);
  });
});

describe('theme resolution', () => {
  const ids = ['cultural-heritage', 'tea-country', 'coast', 'wildlife', 'spiritual'];
  it('activates only themes present in the data', () => {
    expect(activeThemeIds(ids)).toEqual(['heritage', 'hills', 'coast', 'wildlife', 'wellness']);
    expect(activeThemeIds(['coast'])).toEqual(['coast']);
  });
  it('resolves interests for chosen themes', () => {
    expect(resolveInterests(['heritage', 'coast'], ids)).toEqual(['cultural-heritage', 'coast']);
  });
});

describe('rankByOverlap', () => {
  it('excludes items with no overlap and ranks by shared count', () => {
    const items = [
      { n: 1, interests: ['a'] },
      { n: 2, interests: ['a', 'b'] },
      { n: 3, interests: ['c'] },
    ];
    expect(rankByOverlap(items, ['a', 'b']).map((r) => r.item.n)).toEqual([2, 1]);
  });
});
