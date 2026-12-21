import { describe, expect, it } from 'vitest'
import { stories, visibleStories } from '../data/stories'
import { validateStory, type Story } from './stories'

const good: Story = {
  id: 'one', quote: 'A genuine sentence from a guest who gave permission.', name: 'A. Guest',
  consent: { granted: true, on: '2025-02-01', evidence: 'Email, 1 Feb 2025' },
}

describe('guest stories gating', () => {
  it('shows nothing until real, consented stories exist', () => expect(visibleStories()).toEqual([]))
  it('everything in the data file validates', () => {
    for (const s of stories) expect(validateStory(s)).toEqual([])
  })
  it('requires recorded consent', () => {
    expect(validateStory(good)).toEqual([])
    expect(validateStory({ ...good, consent: { ...good.consent, granted: false } })).toContain('consent not granted')
    expect(validateStory({ ...good, consent: { ...good.consent, evidence: '' } })).toContain('consent.evidence is required')
  })
  it('rejects placeholder names and text', () => {
    expect(validateStory({ ...good, name: 'John Doe' })).toContain('contains placeholder text')
  })
})
