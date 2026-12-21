import Link from 'next/link'
import { Art } from '@/components/ui/Art'
import { liveArticles } from '@/data/journal'
import { formatIsoDate } from '@/lib/validate'
import type { SceneName } from '@/lib/scenes'
import e from '@/components/ui/editorial.module.css'

export function JournalSection() {
  const list = liveArticles().slice(0, 3)
  if (list.length === 0) return null
  const [lead, ...rest] = list
  return (
    <section className={e.band} aria-labelledby="journal-h">
      <div className={e.inner}>
        <div className={e.head}>
          <p className={e.kicker}>Journal</p>
          <h2 id="journal-h" className={e.h2}>Notes from the island</h2>
        </div>
        <div className={e.split}>
          <article style={{ position: 'relative' }}>
            <div className={e.media}><Art scene={lead.scene as SceneName} ratio="3x4" sizes="(min-width: 56rem) 45vw, 100vw" /></div>
            <p className={e.meta} style={{ marginTop: '1rem' }}>{formatIsoDate(lead.published as string)}</p>
            <h3 className={e.title}>
              <Link href={`/journal/${lead.slug}`} className={e.stretch}>{lead.title}</Link>
            </h3>
            <p className={e.text}>{lead.dek}</p>
          </article>
          <div>
            {rest.length > 0 && (
              <ul className={e.list}>
                {rest.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/journal/${a.slug}`} className={e.listLink}>
                      <span className={e.listNote}>{formatIsoDate(a.published as string)}</span>
                      <span className={e.listName}>{a.title}</span>
                      <span className={e.listNote}>{a.dek}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <div className={e.actions}><Link href="/journal" className={e.btnGhost}>Read the journal</Link></div>
          </div>
        </div>
        <p className={e.cap}>Illustrative artwork</p>
      </div>
    </section>
  )
}
