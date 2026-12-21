import { visibleStories } from '@/data/stories'
import e from '@/components/ui/editorial.module.css'

export function GuestStories() {
  const list = visibleStories()
  if (list.length === 0) return null
  const [lead, ...rest] = list
  return (
    <section className={`${e.band} ${e.bandAlt}`} aria-labelledby="stories-h">
      <div className={e.inner}>
        <div className={e.head}>
          <p className={e.kicker}>Guest stories</p>
          <h2 id="stories-h" className={e.h2}>In their words</h2>
        </div>
        <div className={e.split}>
          <figure style={{ margin: 0 }}>
            <blockquote className={e.quote}><p>{lead.quote}</p></blockquote>
            <figcaption className={e.meta}>{lead.name}{lead.context ? `, ${lead.context}` : ''}</figcaption>
          </figure>
          {rest.length > 0 && (
            <div>
              {rest.map((s) => (
                <figure key={s.id} style={{ margin: '0 0 2rem' }}>
                  <blockquote className={e.quote}><p style={{ fontSize: '1.125rem' }}>{s.quote}</p></blockquote>
                  <figcaption className={e.meta}>{s.name}{s.context ? `, ${s.context}` : ''}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
