import type { Metadata } from 'next'
import Link from 'next/link'
import { Art } from '@/components/ui/Art'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { interestLabel } from '@/lib/atlas'
import { experienceList } from '@/lib/experiences'
import e from '@/components/ui/editorial.module.css'

export const metadata: Metadata = {
  title: 'Experiences',
  description: 'Experiences that can be woven into a bespoke journey of Sri Lanka.',
  alternates: { canonical: '/experiences' },
}

export default function ExperiencesPage() {
  return (
    <div className={e.wrap}>
      <Breadcrumbs items={[{ label: 'Experiences' }]} />
      <header className={e.head} style={{ marginTop: '1.5rem' }}>
        <p className={e.kicker}>Experiences</p>
        <h1 className={e.h2}>Days shaped around what moves you</h1>
        <p className={e.text}>
          Each of these can be woven into a journey of its own design. Tell us which draw you, and we shape the days around them.
        </p>
      </header>

      {experienceList.length === 0 ? (
        <p className={e.text}>Our experiences are being prepared. In the meantime, tell us what you have in mind.</p>
      ) : (
        <ul className={e.rows}>
          {experienceList.map((x) => (
            <li key={x.id} className={e.row}>
              <div className={e.media}><Art scene={x.scene} ratio="3x4" sizes="(min-width: 48rem) 40vw, 100vw" /></div>
              <div>
                {x.interests.length > 0 && (
                  <p className={e.kicker}>{x.interests.slice(0, 2).map(interestLabel).join(' · ')}</p>
                )}
                <h2 className={e.title}>
                  <Link href={`/experiences/${x.id}`} className={e.stretch}>{x.title}</Link>
                </h2>
                {x.summary && <p className={e.text}>{x.summary}</p>}
                <p className={e.cap}>Illustrative artwork</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
