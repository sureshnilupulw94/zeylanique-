import { wildlifeCare } from '@/data/wildlife-care'
import e from '@/components/ui/editorial.module.css'

export function WildlifeCare() {
  return (
    <section className={e.band} aria-labelledby="care-h">
      <div className={e.inner}>
        <div className={e.head}>
          <p className={e.kicker}>Responsible encounters</p>
          <h2 id="care-h" className={e.h2}>{wildlifeCare.heading}</h2>
          <p className={e.text}>{wildlifeCare.intro}</p>
        </div>
        <ul className={e.list}>
          {wildlifeCare.principles.map((p) => (
            <li key={p.title} style={{ padding: '1rem 0' }}>
              <h3 className={e.h3}>{p.title}</h3>
              <p className={e.text} style={{ marginBottom: 0 }}>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
