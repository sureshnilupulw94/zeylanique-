import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { StayPhoto } from '@/components/stays/StayPhoto'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { stayById, visibleStays } from '@/data/stays'
import { humanise, placeById } from '@/lib/atlas'
import { STAY_KINDS } from '@/lib/stays'
import { formatIsoDate } from '@/lib/validate'
import e from '@/components/ui/editorial.module.css'

export const dynamicParams = false
export const generateStaticParams = () => visibleStays().map((s) => ({ id: s.id }))

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const s = stayById(params.id)
  return s ? { title: s.name, description: s.summary, alternates: { canonical: `/stays/${s.id}` } } : {}
}

export default function StayPage({ params }: { params: { id: string } }) {
  const s = stayById(params.id)
  if (!s) notFound()
  const place = placeById(s.destinationId)
  return (
    <div className={e.wrap}>
      <Breadcrumbs items={[{ label: 'Stays', href: '/stays' }, { label: s.name }]} />
      <div className={e.split} style={{ marginTop: '1.5rem' }}>
        <div>
          <p className={e.kicker}>{STAY_KINDS[s.kind]}</p>
          <h1 className={e.h2}>{s.name}</h1>
          <p className={e.meta}>
            {place ? <Link href={`/destinations/${place.id}`}>{place.name}</Link> : humanise(s.destinationId)}
          </p>
          <p className={e.text}>{s.summary}</p>
          {s.highlights && s.highlights.length > 0 && (
            <ul className={e.text}>{s.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          )}
          {s.relationship && <p className={e.text}><strong>How we work with this stay.</strong> {s.relationship}</p>}
          <p className={e.meta}>Details confirmed by our team on {formatIsoDate(s.verifiedOn as string)}. Availability and rates are confirmed in your proposal.</p>
          <div className={e.actions}>
            <Link className={e.btn} href={`/plan-your-journey?place=${encodeURIComponent(s.destinationId)}`}>Include this in a journey</Link>
            <Link className={e.btnGhost} href="/contact?intent=design">Speak to us</Link>
          </div>
        </div>
        <StayPhoto stay={s} priority />
      </div>
    </div>
  )
}
