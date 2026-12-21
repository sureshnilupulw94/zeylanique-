import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { journeyBySlug, publishedJourneys, journeyStops } from '@/data/journeys';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { HeartButton } from '@/components/ui/HeartButton';
import { Button } from '@/components/ui/Button';
import { priceLabel, formatMonths } from '@/lib/format';

export const generateStaticParams = () => publishedJourneys.map((j) => ({ slug: j.slug }));
export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const j = journeyBySlug(params.slug);
  return j ? { title: `${j.name}, ${j.days} days`, description: j.intro, alternates: { canonical: `/journeys/${j.slug}` } } : {};
}

export default function JourneyPage({ params }: { params: { slug: string } }) {
  const j = journeyBySlug(params.slug);
  if (!j) notFound();
  const stops = journeyStops(j);
  const price = priceLabel(j);
  const jsonLd = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Journeys', item: '/journeys' }, { '@type': 'ListItem', position: 2, name: j.name } ] };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="jhero">
        <MediaFrame media={j.media} priority sizes="100vw" />
        <div className="container">
          <p className="crumbs"><Link href="/journeys">Journeys</Link> / {j.name}</p>
          <p className="eyebrow">{j.days} days / {j.nights} nights</p>
          <h1 className="display" style={{ margin: '1rem 0' }}>{j.name}</h1>
          <p className="lead" style={{ color: 'var(--ivory-200)' }}>{j.intro}</p>
          <ul className="stops">{stops.map((s) => <li key={s.id}>{s.name}</li>)}</ul>
        </div>
      </section>

      <section className="section">
        <div className="container container--content">
          <div className="split" style={{ alignItems: 'start' }}>
            <div className="stack">
              <p className="eyebrow">Signature moments</p>
              <ul className="highlights">{j.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            </div>
            <div className="stack">
              <p className="eyebrow">At a glance</p>
              <dl className="facts">
                <div><dt>Route</dt><dd>{j.routeSummary}</dd></div>
                <div><dt>Duration</dt><dd>{j.days} days, {j.nights} nights</dd></div>
                <div><dt>Price</dt><dd>{price ?? 'On request'}</dd></div>
                <div><dt>Style</dt><dd>Private, tailored to you</dd></div>
              </dl>
              {price && <p className="note">Indicative, and confirmed in your personal proposal. Pricing details are being finalised.</p>}
              <h2 className="serif" style={{ fontSize: '1.6rem', marginTop: '1.5rem' }}>Seasons along the route</h2>
              <ul>{stops.map((s) => <li key={s.id} className="note" style={{ padding: '.25rem 0' }}>{s.name}: typically {formatMonths(s.bestMonths)}</li>)}</ul>
              <p className="note">Indicative guidance only; weather and wildlife cannot be guaranteed.</p>
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem', position: 'relative' }}>
                <Button href={`/contact?journey=${j.id}`}>Request this journey</Button>
                <Button href={`/contact?intent=design&journey=${j.id}`} variant="secondary">Personalise it</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cashmere">
        <div className="container container--editorial stack">
          <h2 className="h3">Day by day</h2>
          {j.itinerary.length ? null : <p className="lead">The full day-by-day itinerary, with accommodation and experiences, is shared in your personal proposal. Tell us how you like to travel and we will shape it around you.</p>}
          <div style={{ position: 'relative', height: 52 }}><HeartButton kind="journey" id={j.id} label={j.name} /></div>
        </div>
      </section>
    </>
  );
}
