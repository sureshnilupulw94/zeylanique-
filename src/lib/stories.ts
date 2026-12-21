import { hasPlaceholder, isIsoDate, isKebab } from './validate'

export type Story = {
  id: string
  quote: string
  name: string // exactly as the guest agreed to be shown
  context?: string // e.g. "Travelled in March 2025"
  journeySlug?: string
  consent: {
    granted: boolean
    on: string // YYYY-MM-DD
    evidence: string // internal: where the written permission is kept. Never displayed.
  }
}

export function validateStory(s: Story): string[] {
  const p: string[] = []
  if (!isKebab(s.id)) p.push('id must be kebab-case')
  if (s.quote.trim().length < 20 || s.quote.length > 600) p.push('quote must be 20–600 characters')
  if (!s.name.trim()) p.push('name is required')
  if (!s.consent.granted) p.push('consent not granted')
  if (!isIsoDate(s.consent.on)) p.push('consent.on must be a real YYYY-MM-DD date')
  if (!s.consent.evidence.trim()) p.push('consent.evidence is required')
  if (hasPlaceholder(s.quote, s.name, s.context ?? '')) p.push('contains placeholder text')
  return p
}
