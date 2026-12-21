import { humanise, journeyList, places } from '@/lib/atlas'
import { hasJournal } from '@/data/journal'
import { visibleStays } from '@/data/stays'
import { experienceList } from '@/lib/experiences'

export type NavLink = { label: string; href: string }
export type NavColumn = { title?: string; links: NavLink[] }
export type NavGroup = { id: string; label: string; overview: NavLink; columns: NavColumn[] }
export type NavModel = { groups: NavGroup[]; links: NavLink[] }

export function buildNav(): NavModel {
  const groups: NavGroup[] = []

  const journeys = (journeyList as unknown as { slug: string; title: string }[])
    .map((j) => ({ label: j.title, href: `/journeys/${j.slug}` }))
  groups.push({
    id: 'journeys', label: 'Journeys', overview: { label: 'All journeys', href: '/journeys' },
    columns: [{ links: [...journeys, { label: 'Compare journeys', href: '/compare' }] }],
  })

  const byRegion = new Map<string, NavLink[]>()
  for (const p of places) {
    const region = (p as { region?: string }).region?.trim() || ''
    byRegion.set(region, [...(byRegion.get(region) ?? []), { label: p.name, href: `/destinations/${p.id}` }])
  }
  const columns: NavColumn[] =
    byRegion.size > 1 || (byRegion.size === 1 && !byRegion.has(''))
      ? [...byRegion].map(([r, links]) => ({ title: r ? humanise(r) : 'Elsewhere', links }))
      : [{ links: [...byRegion.values()][0]?.slice(0, 12) ?? [] }]
  groups.push({ id: 'destinations', label: 'Destinations', overview: { label: 'All destinations', href: '/destinations' }, columns })

  if (experienceList.length > 0) {
    groups.push({
      id: 'experiences', label: 'Experiences', overview: { label: 'All experiences', href: '/experiences' },
      columns: [{ links: experienceList.map((x) => ({ label: x.title, href: `/experiences/${x.id}` })) }],
    })
  }

  groups.push({
    id: 'plan', label: 'Plan', overview: { label: 'Plan your journey', href: '/plan-your-journey' },
    columns: [{ links: [
      { label: 'Travel style quiz', href: '/travel-style-quiz' },
      { label: 'Best time to visit', href: '/best-time-to-visit' },
      { label: 'My Collection', href: '/my-collection' },
      { label: 'Contact', href: '/contact' },
    ] }],
  })

  const links: NavLink[] = []
  if (visibleStays().length > 0) links.push({ label: 'Stays', href: '/stays' })
  if (hasJournal()) links.push({ label: 'Journal', href: '/journal' })
  links.push({ label: 'About', href: '/about' })

  return { groups, links }
}
