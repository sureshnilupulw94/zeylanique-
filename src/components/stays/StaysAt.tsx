import Link from 'next/link'
import { staysAt } from '@/data/stays'
import { STAY_KINDS } from '@/lib/stays'
import e from '@/components/ui/editorial.module.css'

export function StaysAt({ destinationId }: { destinationId: string }) {
  const list = staysAt(destinationId)
  if (list.length === 0) return null
  return (
    <section aria-labelledby="stays-here-h" style={{ marginTop: '3rem' }}>
      <h2 id="stays-here-h" className={e.h3}>Where we would stay</h2>
      <ul className={e.list}>
        {list.map((s) => (
          <li key={s.id}>
            <Link href={`/stays/${s.id}`} className={e.listLink}>
              <span className={e.listName}>{s.name}</span>
              <span className={e.listNote}>{STAY_KINDS[s.kind]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
