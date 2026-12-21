import type { Stay } from '@/lib/stays'
import e from '@/components/ui/editorial.module.css'

export function StayPhoto({ stay, priority = false }: { stay: Stay; priority?: boolean }) {
  return (
    <figure style={{ margin: 0 }}>
      <div className={e.media}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={stay.photo.src} alt={stay.photo.alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />
      </div>
      {stay.photo.credit && <figcaption className={e.cap}>Photograph: {stay.photo.credit}</figcaption>}
    </figure>
  )
}
