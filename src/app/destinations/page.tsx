import type { Metadata } from 'next';
import Link from 'next/link';
import { ArtPicture } from '@/components/ui/ArtPicture';
import { interestOptions, places } from '@/lib/atlas';
import { monthsLabel } from '@/lib/designer';
import s from '@/components/destinations/atlas.module.css';

export const metadata: Metadata = {
  title: 'Destinations',
  description: 'Places across Sri Lanka, from ancient cities and tea country to quiet coasts, with indicative seasons.',
  alternates: { canonical: '/destinations' },
};

export default function DestinationsPage({ searchParams }: { searchParams: { interest?: string | string[] } }) {
  const raw = Array.isArray(searchParams.interest) ? searchParams.interest[0] : searchParams.interest;
  const active = interestOptions.find((i) => i.id === raw)?.id ?? null;
  const list = active ? places.filter((p) => p.interests.includes(active)) : places;

  return (
    <div className={s.page}>
      <header className={s.head}>
        <p className={s.eyebrow}>Destinations</p>
        <h1 className={s.title}>The island, place by place</h1>
        <p className={s.intro}>
          Seasons and suggested stays are a starting point. Tell us when you can travel and what you enjoy, and we’ll
          shape the rest with you.
        </p>
      </header>

      <nav aria-label="Filter by interest" className={s.filters}>
        <Link href="/destinations" className={!active ? s.chipOn : s.chip} aria-current={!active ? 'true' : undefined}>All</Link>
        {interestOptions.map((i) => (
          <Link
            key={i.id}
            href={`/destinations?interest=${encodeURIComponent(i.id)}`}
            className={active === i.id ? s.chipOn : s.chip}
            aria-current={active === i.id ? 'true' : undefined}
          >
            {i.label}
          </Link>
        ))}
      </nav>

      {list.length === 0 ? (
        <div className={s.empty}>
          <h2>Let’s discover another possibility.</h2>
          <p><Link href="/destinations">See every destination</Link> or <Link href="/plan-your-journey">tell us what you have in mind</Link>.</p>
        </div>
      ) : (
        <ul className={s.list}>
          {list.map((p) => {
            const months = monthsLabel(p.months);
            return (
              <li key={p.id} className={s.row}>
                <ArtPicture scene={p.scene} variant="thumb" decorative />
                <div className={s.rowBody}>
                  <h2 className={s.name}><Link href={`/destinations/${p.id}`}>{p.name}</Link></h2>
                  {p.region && <p className={s.meta}>{p.region}</p>}
                  <p className={s.blurb}>{p.blurb}</p>
                  {months && <p className={s.meta}>Usually best: {months}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
