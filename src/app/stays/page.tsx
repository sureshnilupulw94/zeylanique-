import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { StayPhoto } from '@/components/stays/StayPhoto'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { visibleStays } from '@/data/stays'
import { humanise, placeById } from '@/lib/atlas'
import { STAY_KINDS, type Stay } from '@/lib/stays'
import e from '@/components/ui/editorial.module.css'

export const metadata: Metadata = {
  title: 'Stays',
  description: 'The places we would choose for you to stay in Sri Lanka.',
  alternates: { canonical: '/stays' },
}

export default function StaysPage() {
  const list = visibleStays()
  if (list.length === 0) notFound()
  const groups = new Map<string, Stay[]>()
  for (const s of list) groups.set(s.destinationId, [...(groups.get(s.destinationId) ?? []), s])

  return (
    <div className={e.wrap}>
      <Breadcrumbs items={[{ label: 'Stays' }]} />
      <header className={e.head} style={{ marginTop: '1.5rem' }}>
        <p className={e.kicker}>Stays</p>
        <h1 className={e.h2}>Where you will rest</h1>
        <p className={e.text}>Availability and rates are confirmed in your proposal.</p>
      </header>
      {[...groups].map(([destId, items]) => (
        <section key={destId} aria-labelledby={`g-${destId}`} style={{ marginBottom: '4rem' }}>
          <h2 id={`g-${destId}`} className={e.h3}>{placeById(destId)?.name ?? humanise(destId)}</h2>
          <ul className={e.rows}>
            {items.map((s) => (
              <li key={s.id} className={e.row}>
                <StayPhoto stay={s} />
                <div>
                  <p className={e.kicker}>{STAY_KINDS[s.kind]}</p>
                  <h3 className={e.title}><Link href={`/stays/${s.id}`} className={e.stretch}>{s.name}</Link></h3>
                  <p className={e.text}>{s.summary}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
