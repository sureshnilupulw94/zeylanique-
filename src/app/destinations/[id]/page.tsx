import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArtPicture } from '@/components/ui/ArtPicture';
import { MonthStrip } from '@/components/destinations/MonthStrip';
import { interestLabel, journeysVisiting, placeById, places, similarPlaces } from '@/lib/atlas';
import s from '@/components/destinations/atlas.module.css';

export const dynamicParams = false;
export const generateStaticParams = () => places.map((p) => ({ id: p.id }));

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const p = placeById(params.id);
  if (!p) return { title: 'Destination not found' };
  const description = p.blurb.length > 160 ? `${p.blurb.slice(0, 157).trimEnd()}…` : p.blurb;
  return { title: p.name, description, alternates: { canonical: `/destinations/${p.id}` } };
}

export default function DestinationPage({ params }: { params: { id: string } }) {
  const p = placeById(params.id);
  if (!p) notFound();
  const journeys = journeysVisiting(p.id);
  const similar = similarPlaces(p);
  const wildlife = /wild|safari/.test(p.interests.join(' ').toLowerCase());

  return (
    <article className={s.page}>
      <nav aria-label="Breadcrumb" className={s.crumbs}>
        <Link href="/destinations">Destinations</Link>
      </nav>
      <header className={s.head}>
        {p.region && <p className={s.eyebrow}>{p.region}</p>}
        <h1 className={s.title}>{p.name}</h1>
        <p className={s.intro}>{p.blurb}</p>
      </header>

      <ArtPicture scene={p.scene} priority />

      <section className={s.facts} aria-label={`About ${p.name}`}>
        {p.nights !== null && (
          <div>
            <h2 className={s.factHead}>Suggested stay</h2>
            <p>
              {p.nights} {p.nights === 1 ? 'night' : 'nights'}. A starting point that we adjust to your pace.
            </p>
          </div>
        )}
        {p.months.length > 0 && (
          <div>
            <h2 className={s.factHead}>Best months</h2>
            <MonthStrip months={p.months} />
          </div>
        )}
        {p.interests.length > 0 && (
          <div>
            <h2 className={s.factHead}>Known for</h2>
            <p>{p.interests.map(interestLabel).join(', ')}</p>
          </div>
        )}
      </section>

      {wildlife && (
        <p className={s.callout} role="note">
          Wildlife is wild. Sightings are never guaranteed, and we plan encounters that keep a respectful distance
          from animals and their habitats.
        </p>
      )}

      {journeys.length > 0 && (
        <section className={s.block}>
          <h2 className={s.h2}>Journeys that include {p.name}</h2>
          <ul className={s.links}>
            {journeys.map((j) => (
              <li key={j.slug}><Link href={`/journeys/${j.slug}`}>{j.title}</Link></li>
            ))}
          </ul>
        </section>
      )}

      {similar.length > 0 && (
        <section className={s.block}>
          <h2 className={s.h2}>Places with a similar character</h2>
          <ul className={s.links}>
            {similar.map((o) => (
              <li key={o.id}><Link href={`/destinations/${o.id}`}>{o.name}</Link></li>
            ))}
          </ul>
        </section>
      )}

      <section className={s.cta}>
        <h2 className={s.h2}>Would you like {p.name} in your journey?</h2>
        <p>Start a brief with it already chosen. Nothing is sent until you decide.</p>
        <Link href={`/plan-your-journey?place=${encodeURIComponent(p.id)}`} className={s.ctaBtn}>Plan a journey with {p.name}</Link>
      </section>
    </article>
  );
}
