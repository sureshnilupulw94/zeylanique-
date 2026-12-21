import Link from 'next/link';
import { visibleItinerary } from '@/data/itineraries';
import { places } from '@/lib/atlas';
import { findPlaceByName, overnightStays } from '@/lib/itinerary';
import s from './itinerary.module.css';

export function ItinerarySection({ slug }: { slug: string }) {
  const it = visibleItinerary(slug);
  if (!it) return null;

  const stays = overnightStays(it.days);
  const ids = [
    ...new Set(it.days.map((d) => findPlaceByName(places, d.place)?.id).filter((x): x is string => !!x)),
  ];

  return (
    <section id="itinerary" className={s.section} aria-labelledby="itinerary-h">
      <h2 id="itinerary-h" className={s.h2}>Day by day</h2>
      <p className={s.lead}>
        A sample shape for this journey. The order, pace and places to stay are shaped around you and confirmed in
        your written proposal.
      </p>

      {!it.reviewed && (
        <p className={s.draft} role="note">
          <strong>Illustrative outline.</strong> This itinerary has not yet been reviewed by our team and may change.
        </p>
      )}

      {stays.length > 0 && (
        <p className={s.stays}>
          <strong>Where you stay:</strong>{' '}
          {stays.map((x) => `${x.nights} ${x.nights === 1 ? 'night' : 'nights'} in ${x.place}`).join(', ')}.
        </p>
      )}

      <ol className={s.days}>
        {it.days.map((d) => {
          const place = findPlaceByName(places, d.place);
          return (
            <li key={d.day} className={s.day}>
              <span className={s.num} aria-hidden="true">{String(d.day).padStart(2, '0')}</span>
              <div className={s.body}>
                <p className={s.label}>Day {d.day}{d.place && <> · {place ? <Link href={`/destinations/${place.id}`}>{d.place}</Link> : d.place}</>}</p>
                <h3 className={s.title}>{d.title}</h3>
                <p className={s.text}>{d.text}</p>
                {d.moments.length > 0 && (
                  <ul className={s.moments}>
                    {d.moments.map((m) => <li key={m}>{m}</li>)}
                  </ul>
                )}
                {d.overnight && <p className={s.overnight}>Overnight in {d.overnight}</p>}
              </div>
            </li>
          );
        })}
      </ol>

      <p className={s.fine}>
        Wildlife, weather and train services are outside anyone’s control, so none of them is promised.
      </p>
      <div className={s.actions}>
        <Link
          href={ids.length ? `/plan-your-journey?place=${ids.join(',')}` : '/plan-your-journey'}
          className={s.primary}
        >
          Shape this journey with us
        </Link>
        <Link href={`/contact?journey=${encodeURIComponent(slug)}`} className={s.ghost}>Ask about this journey</Link>
      </div>
    </section>
  );
}
