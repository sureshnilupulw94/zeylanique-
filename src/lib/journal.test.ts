import { describe, expect, it } from 'vitest'
import { articles, liveArticles } from '../data/journal'
import { publishedArticles, validateArticle, type Article } from './journal'

const good: Article = {
  slug: 'a-good-one', title: 'A good one', dek: 'A sufficiently long standfirst for the piece.',
  scene: 'citadel', status: 'published', published: '2025-03-01', author: 'A. Writer', reviewed: true,
  body: [{ type: 'p', text: 'Real words.' }],
}

describe('journal gating', () => {
  it('shows nothing while every article is a draft', () => {
    expect(liveArticles()).toEqual([])
  })
  it('keeps the three carried-over titles as drafts', () => {
    expect(articles.map((a) => a.status)).toEqual(['draft', 'draft', 'draft'])
  })
  it('publishes only valid, reviewed, dated articles', () => {
    const now = new Date('2025-06-01T00:00:00Z')
    expect(publishedArticles([good], now)).toHaveLength(1)
    expect(publishedArticles([{ ...good, reviewed: false }], now)).toHaveLength(0)
    expect(publishedArticles([{ ...good, author: '' }], now)).toHaveLength(0)
    expect(publishedArticles([{ ...good, body: [] }], now)).toHaveLength(0)
  })
  it('holds back future-dated articles', () => {
    expect(publishedArticles([{ ...good, published: '2030-01-01' }], new Date('2025-06-01T00:00:00Z'))).toHaveLength(0)
  })
  it('rejects placeholder text and impossible dates', () => {
    expect(validateArticle({ ...good, dek: 'Lorem ipsum dolor sit amet, consectetur.' })).toContain('contains placeholder text')
    expect(validateArticle({ ...good, published: '2025-02-30' })).toContain('published must be a real YYYY-MM-DD date')
  })
  it('sorts newest first', () => {
    const older = { ...good, slug: 'older', published: '2025-01-01' }
    expect(publishedArticles([older, good], new Date('2025-06-01T00:00:00Z')).map((a) => a.slug)).toEqual(['a-good-one', 'older'])
  })
})
