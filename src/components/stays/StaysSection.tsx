import Link from 'next/link'
import { visibleStays } from '@/data/stays'
import { STAY_KINDS } from '@/lib/stays'
import { placeById } from '@/lib/atlas'
import { StayPhoto } from './StayPhoto'
import e from '@/components/ui/editorial.module.css'

export function StaysSection() {
  const list = visibleStays().slice(0, 4)
  if (list.length === 0) return null
  const [lead, ...rest] = list
  return (
    <section className={`${e.band} ${e.bandAlt}`} aria-labelledby="stays-h">
      <div className={e.inner}>
        <div className={e.head}>
          <p className={e.kicker}>Stays</p>
          <h2 id="stays-h" className={e.h2}>Where you will rest</h2>
          <p className={e.text}>Availability and rates are confirmed in your proposal.</p>
        </div>
        <div className={e.split}>
          <article style={{ position: 'relative' }}>
            <StayPhoto stay={lead} />
            <p className={e.meta} style={{ marginTop: '1rem' }}>
              {STAY_KINDS[lead.kind]}{placeById(lead.destinationId) ? ` · ${placeById(lead.destinationId)?.name}` : ''}
            </p>
            <h3 className={e.title}><Link href={`/stays/${lead.id}`} className={e.stretch}>{lead.name}</Link></h3>
            <p className={e.text}>{lead.summary}</p>
          </article>
          <div>
            {rest.length > 0 && (
              <ul className={e.list}>
                {rest.map((s) => (
                  <li key={s.id}>
                    <Link href={`/stays/${s.id}`} className={e.listLink}>
                      <span className={e.listNote}>{STAY_KINDS[s.kind]}</span>
                      <span className={e.listName}>{s.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <div className={e.actions}><Link href="/stays" className={e.btnGhost}>All stays</Link></div>
          </div>
        </div>
      </div>
    </section>
  )
}
