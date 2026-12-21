import { hasPlaceholder, isIsoDate, isKebab } from './validate'

export const SCENE_IDS = ['citadel', 'highlands', 'shoreline', 'forest', 'arches', 'fort', 'temple', 'night'] as const
export type SceneId = (typeof SCENE_IDS)[number]

export type Block =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'quote'; text: string; cite?: string }

export type Article = {
  slug: string
  title: string
  dek: string
  scene: SceneId
  status: 'draft' | 'published'
  published: string | null // YYYY-MM-DD
  author: string
  authorRole?: string
  reviewed: boolean
  body: Block[]
}

export function validateArticle(a: Article): string[] {
  const p: string[] = []
  if (!isKebab(a.slug)) p.push('slug must be lower-case kebab-case')
  if (!a.title.trim()) p.push('title is required')
  if (a.dek.trim().length < 20) p.push('dek is too short')
  if (!a.author.trim()) p.push('a named author is required')
  if (!isIsoDate(a.published)) p.push('published must be a real YYYY-MM-DD date')
  if (!a.reviewed) p.push('article has not been reviewed')
  if (!a.body.some((b) => b.type === 'p' && b.text.trim().length > 0)) p.push('body needs at least one paragraph')
  if (hasPlaceholder(a.title, a.dek, a.author, ...a.body.map((b) => b.text))) p.push('contains placeholder text')
  return p
}

export function publishedArticles(list: Article[], now = new Date()): Article[] {
  const today = now.toISOString().slice(0, 10)
  return list
    .filter((a) => a.status === 'published' && validateArticle(a).length === 0 && (a.published as string) <= today)
    .sort((x, y) => (y.published as string).localeCompare(x.published as string))
}

export function readingMinutes(a: Article): number {
  const words = a.body.reduce((n, b) => n + b.text.split(/\s+/).filter(Boolean).length, 0)
  return Math.max(1, Math.round(words / 200))
}
