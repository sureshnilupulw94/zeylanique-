import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { WildlifeCare } from '@/components/experiences/WildlifeCare'
import { Art } from '@/components/ui/Art'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { interestLabel } from '@/lib/atlas'
import { experienceById, experienceList, notesFor, relatedJourneys, relatedPlaces } from '@/lib/experiences'
import e from '@/components/ui/editorial.module.css'

export const dynamicParams = false
export const generateStaticParams = () => experienceList.map((x) => ({ id: x.id }))

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const x = experienceById(params.id)
  if (!x) return {}
  return { title: x.title, description: x.summary || undefined, alternates: { canonical: `/experiences/${x.id}` } }
}

export default function ExperiencePage({ params }: { params: { id: string } }) {
  const x = experienceById(params.id)
  if (!x) notFound()
  const notes = notesFor(x.id)
  const placesList = relatedPlaces(x)
  const journeys = relatedJourneys(x)
  const seed = x.interests[0] ? `?interest=${encodeURIComponent(x.interests[0])}` : ''

  return (
    <>
      <div className={e.wrap}>
        <Breadcrumbs items={[{ label: 'Experiences', href: '/experiences' }, { label: x.title }]} />
        <div className={e.split} style={{ marginTop: '1.5rem' }}>
          <div>
            {x.interests.length > 0 && (
              <p className={e.kicker}>{x.interests.map(interestLabel).join(' · ')}</p>
            )}
            <h1 className={e.h2}>{x.title}</h1>
            {x.summary && <p className={e.text}>{x.summary}</p>}
            {notes?.lead && <p className={e.text}>{notes.lead}</p>}
            <div className={e.actions}>
              <Link className={e.btn} href={`/plan-your-journey${seed}`}>Design a journey around this</Link>
              <Link className={e.btnGhost} href="/contact?intent=design">Speak to us</Link>
            </div>
          </div>
          <div>
            <div className={e.media}><Art scene={x.scene} ratio="3x4" priority sizes="(min-width: 56rem) 40vw, 100vw" /></div>
            <p className={e.cap}>Illustrative artwork</p>
          </div>
        </div>

        {(notes?.expect?.length || notes?.consider?.length) && (
          <div className={e.split} style={{ marginTop: '3rem' }}>
            {notes?.expect?.length ? (
              <section aria-labelledby="expect-h">
                <h2 id="expect-h" className={e.h3}>What to expect</h2>
                <ul className={e.text}>{notes.expect.map((t) => <li key={t}>{t}</li>)}</ul>
              </section>
            ) : null}
            {notes?.consider?.length ? (
              <section aria-labelledby="consider-h">
                <h2 id="consider-h" className={e.h3}>Worth knowing</h2>
                <ul className={e.text}>{notes.consider.map((t) => <li key={t}>{t}</li>)}</ul>
              </section>
            ) : null}
          </div>
        )}

        {(placesList.length > 0 || journeys.length > 0) && (
          <div className={e.split} style={{ marginTop: '3.5rem' }}>
            {placesList.length > 0 && (
              <section aria-labelledby="places-h">
                <h2 id="places-h" className={e.h3}>Places that share this interest</h2>
                <ul className={e.list}>
                  {placesList.map((p) => (
                    <li key={p.id}>
                      <Link className={e.listLink} href={`/destinations/${p.id}`}>
                        <span className={e.listName}>{p.name}</span>
                        {p.blurb && <span className={e.listNote}>{p.blurb}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {journeys.length > 0 && (
              <section aria-labelledby="journeys-h">
                <h2 id="journeys-h" className={e.h3}>Journeys with a similar emphasis</h2>
                <ul className={e.list}>
                  {journeys.map((j) => (
                    <li key={j.slug}>
                      <Link className={e.listLink} href={`/journeys/${j.slug}`}>
                        <span className={e.listName}>{j.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </div>
      {x.isWildlife && <WildlifeCare />}
    </>
  )
}
