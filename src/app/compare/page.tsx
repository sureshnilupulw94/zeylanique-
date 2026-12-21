import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { itineraryFor, visibleItinerary } from '@/data/itineraries';
import { interestLabel, journeyDetails, type JourneyDetail } from '@/lib/atlas';
import { MAX_COMPARE, commonMonths, parseCompare, sharedItems } from '@/lib/compare';
import { monthsLabel } from '@/lib/designer';
import a from '@/components/destinations/atlas.module.css';
import s from '@/components/compare/compare.module.css';

type SP = Record<string, string | string[] | undefined>;

export function generateMetadata({ searchParams }: { searchParams: SP }): Metadata {
  return {
    title: 'Compare Journeys',
    description: 'Set our signature journeys side by side: length, themes, places and the months they usually suit.',
    alternates: { canonical: '/compare' },
    robots: searchParams.journeys ? { index: false, follow: true } : undefined,
  };
}

type Col = { d: JourneyDetail; length: string; highlights: string[]; hasOutline: boolean };

export default function ComparePage({ searchParams }: { searchParams: SP }) {
  const { ids, dropped } = parseCompare(searchParams.journeys, journeyDetails.map((j) => j.slug));
  const cols: Col[] = ids.map((id) => {
    const d = journeyDetails.find((j) => j.slug === id)!;
    const full = itineraryFor(id);
    return {
      d,
      length: d.duration ?? (full ? `${full.nights + 1} days / ${full.nights} nights` : 'To be confirmed'),
      highlights: full?.highlights ?? [],
      hasOutline: visibleItinerary(id) !== null,
    };
  });

  const ready = cols.length >= 2;
  const themes = sharedItems(cols.map((c) => c.d.interests));
  const stopIds = sharedItems(cols.map((c) => c.d.stops.map((p) => p.id)));
  const sharedStops = ready ? cols[0].d.stops.filter((p) => stopIds.includes(p.id)) : [];

  const rows: { label: string; cell: (c: Col) => ReactNode }[] = [
    { label: 'Length', cell: (c) => c.length },
    {
      label: 'Guide price',
      cell: (c) => (
        <>
          {c.d.price}
          {c.d.priceNote && <span className={s.small}>{c.d.priceNote}</span>}
        </>
      ),
    },
    {
      label: 'Themes',
      cell: (c) => (c.d.interests.length ? c.d.interests.map(interestLabel).join(', ') : <span className={s.small}>Not recorded</span>),
    },
    {
      label: 'Places',
      cell: (c) =>
        c.d.stops.length ? (
          <ul className={s.plain}>
            {c.d.stops.map((p) => <li key={p.id}><Link href={`/destinations/${p.id}`}>{p.name}</Link></li>)}
          </ul>
        ) : (
          <span className={s.small}>Not recorded</span>
        ),
    },
    {
      label: 'Usually good at every place',
      cell: (c) => {
        const r = commonMonths(c.d.stops.map((p) => p.months));
        if (r.recorded === 0) return <span className={s.small}>Seasons not recorded</span>;
        const label = monthsLabel(r.months);
        return (
          <>
            {label ?? 'No single month suits every place'}
            <span className={s.small}>
              Indicative only{r.recorded < r.total ? `; ${r.total - r.recorded} place(s) without a recorded season are ignored` : ''}.
            </span>
          </>
        );
      },
    },
    {
      label: 'Signature moments',
      cell: (c) =>
        c.highlights.length ? (
          <ul className={s.plain}>{c.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
        ) : (
          <span className={s.small}>Not recorded</span>
        ),
    },
    {
      label: 'Day by day',
      cell: (c) =>
        c.hasOutline ? <Link href={`/journeys/${c.d.slug}#itinerary`}>View the outline</Link> : <span className={s.small}>Shared in your proposal</span>,
    },
  ];

  return (
    <div className={a.page}>
      <header className={a.head}>
        <p className={a.eyebrow}>Compare</p>
        <h1 className={a.title}>Journeys side by side</h1>
        <p className={a.intro}>
          Choose two or three signature journeys to compare. Every one is a starting point we reshape around you, so
          treat the differences as a guide to where to begin.
        </p>
      </header>

      <form method="get" action="/compare" className={s.chooser}>
        <fieldset>
          <legend>Choose up to {MAX_COMPARE} journeys</legend>
          <div className={s.options}>
            {journeyDetails.map((j) => (
              <label key={j.slug} className={s.option}>
                <input type="checkbox" name="journeys" value={j.slug} defaultChecked={ids.includes(j.slug)} />
                <span>{j.title}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <button type="submit" className={s.submit}>Compare</button>
      </form>

      {dropped > 0 && (
        <p className={a.callout} role="status">We compared the first {MAX_COMPARE} you chose. Remove one to compare a different journey.</p>
      )}

      {!ready ? (
        <p className={s.muted}>
          {cols.length === 1 ? 'Choose at least one more journey to compare.' : 'Choose two or three journeys above.'}{' '}
          Or <Link href="/plan-your-journey">tell us what you have in mind</Link> and we’ll design one from scratch.
        </p>
      ) : (
        <>
          <p className={s.muted} role="status">
            {themes.length > 0 || sharedStops.length > 0 ? (
              <>
                In common:{' '}
                {[
                  themes.length ? `themes: ${themes.map(interestLabel).join(', ')}` : null,
                  sharedStops.length ? `places: ${sharedStops.map((p) => p.name).join(', ')}` : null,
                ].filter(Boolean).join('. ')}.
              </>
            ) : (
              'These journeys have little in common, so the choice is mostly about what you most want to experience.'
            )}
          </p>
          <div className={s.scroll} role="region" aria-label="Comparison. Scrolls sideways on small screens." tabIndex={0}>
            <table className={s.table}>
              <caption className={s.srOnly}>Comparison of {cols.map((c) => c.d.title).join(', ')}</caption>
              <thead>
                <tr>
                  <td className={s.corner} />
                  {cols.map((c) => (
                    <th key={c.d.slug} scope="col">
                      <Link href={`/journeys/${c.d.slug}`}>{c.d.title}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row" className={s.rowHead}>{r.label}</th>
                    {cols.map((c) => <td key={c.d.slug}>{r.cell(c)}</td>)}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <th scope="row" className={s.rowHead}>Next step</th>
                  {cols.map((c) => (
                    <td key={c.d.slug}>
                      <Link href={`/contact?journey=${encodeURIComponent(c.d.slug)}`} className={s.cta}>Ask about this journey</Link>
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
          <p className={s.fine}>
            Prices are guides to scale, not offers. Availability, seasons and wildlife are never promised, and your
            written proposal is the only confirmed price.
          </p>
        </>
      )}
    </div>
  );
}
