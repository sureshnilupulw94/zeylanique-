import { articles, liveArticles } from '@/data/journal'
import { visibleStays } from '@/data/stays'
import { experienceList } from '@/lib/experiences'

void articles
export function extraRoutes(): string[] {
  const routes = ['/experiences', ...experienceList.map((x) => `/experiences/${x.id}`)]
  const live = liveArticles()
  if (live.length) routes.push('/journal', ...live.map((a) => `/journal/${a.slug}`))
  const stays = visibleStays()
  if (stays.length) routes.push('/stays', ...stays.map((s) => `/stays/${s.id}`))
  return routes
}
