import { publishedArticles, type Article, type SceneId } from '../lib/journal'

// Titles carried over from the existing site. Drafts have no body and never render.
const draft = (slug: string, title: string, scene: SceneId): Article => ({
  slug, title, dek: '', scene, status: 'draft', published: null, author: '', reviewed: false, body: [],
})

export const articles: Article[] = [
  draft('water-stone-and-kings', 'Water, Stone and Kings', 'citadel'),
  draft('kandy-the-kingdom-that-kept-its-rhythm', 'Kandy, the Kingdom That Kept Its Rhythm', 'temple'),
  draft('reading-the-ruins-with-a-historian', 'Reading the Ruins with a Historian', 'arches'),
]

export const liveArticles = (now?: Date) => publishedArticles(articles, now)
export const hasJournal = () => liveArticles().length > 0
export const articleBySlug = (slug: string) => liveArticles().find((a) => a.slug === slug)
