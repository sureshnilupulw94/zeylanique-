import { experiences as rawExperiences } from '@/data/experiences'
import { experienceNotes, type ExperienceNote } from '@/data/experience-notes'
import { journeyList, places } from '@/lib/atlas'
import type { SceneName } from '@/lib/scenes'

type Loose = Record<string, unknown>

const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')
const strs = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string')
  : typeof v === 'string' && v ? [v] : []
const asList = (v: unknown): Loose[] =>
  Array.isArray(v) ? (v as Loose[])
  : v && typeof v === 'object' ? (Object.values(v as Loose) as Loose[])
  : []

const SCENES: SceneName[] = ['citadel', 'highlands', 'shoreline', 'forest', 'arches', 'fort', 'temple', 'night'] as SceneName[]
const WILDLIFE = /wild|safari|leopard|elephant|whale|bird|turtle|primate/i

export type ExperienceLite = {
  id: string
  title: string
  summary: string
  interests: string[]
  scene: SceneName
  isWildlife: boolean
}

function toExperience(r: Loose, i: number): ExperienceLite {
  const id = str(r.slug) || str(r.id)
  const title = str(r.title) || str(r.name)
  const interests = strs(r.interests ?? r.interest ?? r.tags)
  const media = (r.media ?? {}) as Loose
  const wanted = str(media.scene) || str(r.scene)
  const scene = (SCENES as string[]).includes(wanted) ? (wanted as SceneName) : SCENES[i % SCENES.length]
  return {
    id,
    title,
    summary: str(r.summary) || str(r.blurb) || str(r.description) || str(r.tagline),
    interests,
    scene,
    isWildlife: WILDLIFE.test(`${id} ${title}`) || interests.some((x) => WILDLIFE.test(x)),
  }
}

export const experienceList: ExperienceLite[] = asList(rawExperiences)
  .map(toExperience)
  .filter((e) => e.id && e.title)

export const experienceById = (id: string) => experienceList.find((e) => e.id === id)
export const notesFor = (id: string): ExperienceNote | undefined => experienceNotes[id]

const overlap = (a: string[], b: string[]) => a.filter((x) => b.includes(x)).length

export function relatedPlaces(x: ExperienceLite, limit = 6) {
  return places
    .map((p) => ({ p, n: overlap(x.interests, (p as { interests?: string[] }).interests ?? []) }))
    .filter((r) => r.n > 0)
    .sort((a, b) => b.n - a.n || a.p.name.localeCompare(b.p.name))
    .slice(0, limit)
    .map((r) => r.p)
}

export function relatedJourneys(x: ExperienceLite): { slug: string; title: string }[] {
  return journeyList
    .map((j) => j as unknown as Loose)
    .map((j) => ({ slug: str(j.slug), title: str(j.title), n: overlap(x.interests, strs(j.interests)) }))
    .filter((j) => j.slug && j.n > 0)
    .sort((a, b) => b.n - a.n)
    .map(({ slug, title }) => ({ slug, title }))
}
