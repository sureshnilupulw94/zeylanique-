import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Art } from '@/components/ui/Art'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { liveArticles } from '@/data/journal'
import { readingMinutes } from '@/lib/journal'
import { formatIsoDate } from '@/lib/validate'
import type { SceneName } from '@/lib/scenes'
import e from '@/components/ui/editorial.module.css'

export const metadata: Metadata = {
  title: 'Journal',
  description: 'Writing on Sri Lanka: its places, history and rhythms.',
  alternates: { canonical: '/journal' },
}

export default function JournalPage() {
  const list = liveArticles()
  if (list.length === 0) notFound() // no journal until there is something to read
  return (
    <div className={e.wrap}>
      <Breadcrumbs items={[{ label: 'Journal' }]} />
      <header className={e.head} style={{ marginTop: '1.5rem' }}>
        <p className={e.kicker}>Journal</p>
        <h1 className={e.h2}>Notes from the island</h1>
      </header>
      <ul className={e.rows}>
        {list.map((a) => (
          <li key={a.slug} className={e.row}>
            <div className={e.media}><Art scene={a.scene as SceneName} ratio="3x4" sizes="(min-width: 48rem) 40vw, 100vw" /></div>
            <div>
              <p className={e.meta}>{formatIsoDate(a.published as string)} · {readingMinutes(a)} min read · {a.author}</p>
              <h2 className={e.title}><Link href={`/journal/${a.slug}`} className={e.stretch}>{a.title}</Link></h2>
              <p className={e.text}>{a.dek}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
