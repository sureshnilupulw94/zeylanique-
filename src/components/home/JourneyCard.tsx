import Link from 'next/link';
import type { Journey } from '@/types';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { HeartButton } from '@/components/ui/HeartButton';
import { priceLabel } from '@/lib/format';

export function JourneyCard({ journey, index, note }: { journey: Journey; index: number; note?: string }) {
  const price = priceLabel(journey);
  return (
    <article className="jcard">
      <div className="jcard__media">
        <MediaFrame media={journey.media} sizes="(max-width:700px) 80vw, 420px" />
        <span className="jcard__num">{String(index + 1).padStart(2, '0')}</span>
        <HeartButton kind="journey" id={journey.id} label={journey.name} />
      </div>
      <div className="jcard__body">
        <p className="jcard__meta">{journey.days} days / {journey.nights} nights</p>
        <h3>{journey.name}</h3>
        <p className="jcard__meta" style={{ textTransform: 'none', letterSpacing: '.04em' }}>{journey.routeSummary}</p>
        <p style={{ opacity: .9 }}>{journey.intro}</p>
        {note && <p className="reason">{note}</p>}
        <p className="jcard__price">{price ?? 'Price on request'}</p>
        <div className="jcard__actions">
          <Link className="link-arrow" href={`/journeys/${journey.slug}`}>View journey <span aria-hidden="true">→</span></Link>
          <Link className="link-arrow" href={`/contact?journey=${journey.id}`}>Personalise</Link>
        </div>
      </div>
    </article>
  );
}
