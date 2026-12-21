import { describe, expect, it } from 'vitest'
import { stays, visibleStays } from '../data/stays'
import { validateStay, type Stay } from './stays'

const good: Stay = {
  id: 'a-stay', name: 'A Stay', destinationId: 'kandy', kind: 'boutique',
  summary: 'A summary written by the team, long enough to pass the length check.',
  photo: { src: '/photos/a-stay.jpg', alt: 'The veranda at dusk, seen from the garden' },
  verified: true, verifiedOn: '2025-02-01',
}

describe('stays gating', () => {
  it('shows nothing until verified properties exist', () => {
    expect(visibleStays()).toEqual([])
  })
  it('every stay you add must either validate or be unverified', () => {
    for (const s of stays) if (s.verified) expect(validateStay(s)).toEqual([])
  })
  it('accepts a complete, verified stay', () => {
    expect(validateStay(good)).toEqual([])
  })
  it('rejects unverified, photo-less or placeholder stays', () => {
    expect(validateStay({ ...good, verified: false })).toContain('stay has not been verified')
    expect(validateStay({ ...good, photo: { src: 'photo.jpg', alt: good.photo.alt } })).toContain('photo.src must be a site path or https URL')
    expect(validateStay({ ...good, summary: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit sed.' })).toContain('contains placeholder text')
    expect(validateStay({ ...good, verifiedOn: null })).toContain('verifiedOn must be a real YYYY-MM-DD date')
  })
})
