import { hasPlaceholder, isSafeSrc } from './validate'

export type Film = {
  title: string
  poster: { src: string; alt: string; mobileSrc?: string }
  sources: { src: string; type: 'video/mp4' | 'video/webm' }[]
  captions: { src: string; srclang: string; label: string } // WebVTT
  transcript: string[] // paragraphs
  durationSeconds?: number
}

export function validateFilm(f: Film): string[] {
  const p: string[] = []
  if (!f.title.trim()) p.push('title is required')
  if (!isSafeSrc(f.poster.src) || f.poster.alt.trim().length < 10) p.push('poster needs a valid src and descriptive alt')
  if (f.sources.length === 0 || f.sources.some((s) => !isSafeSrc(s.src))) p.push('at least one valid video source is required')
  if (!isSafeSrc(f.captions.src) || !f.captions.srclang.trim()) p.push('captions (WebVTT) are required')
  if (!f.transcript.some((t) => t.trim())) p.push('a transcript is required')
  if (hasPlaceholder(f.title, f.poster.alt, ...f.transcript)) p.push('contains placeholder text')
  return p
}

export function durationLabel(s?: number): string {
  if (!s || s <= 0) return ''
  const m = Math.floor(s / 60)
  const r = Math.round(s % 60)
  return m > 0 ? `${m}:${String(r).padStart(2, '0')}` : `0:${String(r).padStart(2, '0')}`
}
