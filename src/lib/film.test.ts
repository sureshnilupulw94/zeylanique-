import { describe, expect, it } from 'vitest'
import { playableFilm } from '../data/film'
import { durationLabel, validateFilm, type Film } from './film'

const good: Film = {
  title: 'A film', poster: { src: '/film/poster.jpg', alt: 'A wide view of hills at first light' },
  sources: [{ src: '/film/film.mp4', type: 'video/mp4' }],
  captions: { src: '/film/en.vtt', srclang: 'en', label: 'English' },
  transcript: ['Spoken words and descriptions.'],
}

describe('film gating', () => {
  it('renders nothing while no film exists', () => expect(playableFilm()).toBeNull())
  it('requires captions and a transcript', () => {
    expect(validateFilm(good)).toEqual([])
    expect(validateFilm({ ...good, transcript: [] })).toContain('a transcript is required')
    expect(validateFilm({ ...good, captions: { ...good.captions, src: '' } })).toContain('captions (WebVTT) are required')
  })
  it('requires a poster and a source', () => {
    expect(validateFilm({ ...good, sources: [] })).toContain('at least one valid video source is required')
    expect(validateFilm({ ...good, poster: { src: 'p.jpg', alt: 'x' } }).length).toBeGreaterThan(0)
  })
  it('formats duration', () => {
    expect(durationLabel(95)).toBe('1:35')
    expect(durationLabel(undefined)).toBe('')
  })
})
