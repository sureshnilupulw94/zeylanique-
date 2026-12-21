import { hasPlaceholder, isIsoDate, isKebab, isSafeSrc } from './validate'

export const STAY_KINDS = {
  villa: 'Private villa',
  boutique: 'Boutique hotel',
  camp: 'Tented camp',
  estate: 'Estate bungalow',
  heritage: 'Heritage house',
  lodge: 'Lodge',
  resort: 'Resort',
} as const
export type StayKind = keyof typeof STAY_KINDS

export type Stay = {
  id: string
  name: string
  destinationId: string
  kind: StayKind
  summary: string
  highlights?: string[]
  photo: { src: string; alt: string; credit?: string }
  verified: boolean
  verifiedOn: string | null // YYYY-MM-DD, when your team confirmed the facts
  /** Optional, shown as written. Only state a relationship that exists. */
  relationship?: string
}

export function validateStay(s: Stay): string[] {
  const p: string[] = []
  if (!isKebab(s.id)) p.push('id must be kebab-case')
  if (!s.name.trim()) p.push('name is required')
  if (!s.destinationId.trim()) p.push('destinationId is required')
  if (!(s.kind in STAY_KINDS)) p.push('unknown kind')
  if (s.summary.trim().length < 40) p.push('summary is too short')
  if (!isSafeSrc(s.photo.src)) p.push('photo.src must be a site path or https URL')
  if (s.photo.alt.trim().length < 10) p.push('photo.alt must describe the photograph')
  if (!s.verified) p.push('stay has not been verified')
  if (!isIsoDate(s.verifiedOn)) p.push('verifiedOn must be a real YYYY-MM-DD date')
  if ((s.highlights ?? []).some((h) => !h.trim())) p.push('empty highlight')
  if (hasPlaceholder(s.name, s.summary, s.photo.alt, s.relationship ?? '', ...(s.highlights ?? []))) p.push('contains placeholder text')
  return p
}

export const isPublishable = (s: Stay) => validateStay(s).length === 0
