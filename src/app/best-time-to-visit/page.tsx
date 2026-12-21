import type { Metadata } from 'next';
import Link from 'next/link';
import { SeasonTable } from '@/components/seasons/SeasonTable';
import { regionNotes } from '@/data/seasons';
import { interestOptions, places, type Place } from '@/lib/atlas';
import { MONTHS, monthsLabel, suggestPlaces } from '@/lib/designer';
import { parseMonth, splitBySeason } from '@/lib/seasons';
import a from '@/components/destinations/atlas.module.css';
import s from '@/components/seasons/seasons.module.css';

export const metadata: Metadata = {
  title: 'Best Time to Visit Sri Lanka',
  description: 'Indicative best months for places across Sri Lanka. Seasons differ by region and vary year to year.',
  alternates: { canonical: '/best-time-to-visit' },
};

type SP = Record<string, string | string[] | undefined>;

function href(month: number | null, interest: string | null, hash = '') {
  const q = new URLSearchParams();
  if (month) q.set('month', String(month));
  if (interest) q.set('interest', interest);
  const qs = q.toString();
  return `/best-time-to-visit${qs ? `?${qs}` : ''}${hash}`;
}

function PlaceItem({ place, shared }: { place: Place; shared?: string }) {
  const months = monthsLabel(place.months);
  return (
    <li className={s.item}>
      <Link href={`/destinations/${place.id}`}>{place.name}</Link>
      <span>
        {[place.region, months ? `Usually best: ${months}` : 'Season not recorded', shared].filter(Boolean).join('. ')}
      </span>
    </li>
  );
}

export default function BestTimePage({ searchParams }: { searchParams: SP }) {
  const month = parseMonth(searchParams.month);
  const rawInterest = Array.isArray(searchParams.interest) ? searchParams.interest[0] : searchParams.interest;
  const interest = interestOptions.find((i) => i.id === rawInterest)?.id ?? null;
  const interestName = interestOptions.find((i) => i.id === interest)?.label ?? null;

  const pool = interest ? places.filter((p) => p.interests.includes(interest)) : places;
  const groups = splitBySeason(suggestPlaces(pool, { interests: interest ? [interest] : [], month }));
  const monthName = month ? MONTHS[month - 1] : null;

  return (
    <div className={a.page}>
      <header className={a.head}>
        <p className={a.eyebrow}>When to go</p>
        <h1 className={a.title}>The best time to visit Sri Lanka</h1>
        <p className={a.intro}>
          Seasons differ from region to region, so there is rarely a single best month for the whole island. Choose a
          month to see which places usually suit it. These are indicative guides, not forecasts, and we will always
          advise on your exact dates.
        </p>
      </header>

      <nav aria-label="Choose a month">
        <ul className={s.months}>
          {MONTHS.map((m, i) => (
            <li key={m}>
              <Link
                href={href(i + 1, interest, '#results')}
                className={month === i + 1 ? s.monthOn : s.month}
                aria-current={month === i + 1 ? 'true' : undefined}
              >
                {m}
              </Link>
            </li>
          ))}
        </ul>
        {month && (
          <p><Link href={href(null, interest)} className={a.chip}>Clear month</Link></p>
        )}
      </nav>

      <nav aria-label="Filter by interest" className={a.filters}>
        <Link href={href(month, null, '#results')} className={!interest ? a.chipOn : a.chip} aria-current={!interest ? 'true' : undefined}>
          All places
        </Link>
        {interestOptions.map((i) => (
          <Link key={i.id} href={href(month, i.id, '#results')} className={interest === i.id ? a.chipOn : a.chip} aria-current={interest === i.id ? 'true' : undefined}>
            {i.label}
          </Link>
        ))}
      </nav>

      <section id="results" className={s.results} aria-labelledby="results-h">
        {month && monthName ? (
          <>
            <h2 id="results-h" className={a.h2}>
              {groups.inSeason.length > 0 ? `Places that usually suit ${monthName}` : `Nothing is recorded as usually best in ${monthName}`}
              {interestName ? `: ${interestName}` : ''}
            </h2>
            {groups.inSeason.length > 0 ? (
              <ul className={s.list}>
                {groups.inSeason.map((r) => (
                  <PlaceItem key={r.place.id} place={r.place} shared={r.matches.length ? undefined : undefined} />
                ))}
              </ul>
            ) : (
              <p className={s.muted}>
                That doesn’t mean you can’t travel then. <Link href="/plan-your-journey">Tell us what you have in mind</Link>{' '}
                and we’ll say honestly what to expect.
              </p>
            )}

            {groups.outOfSeason.length > 0 && (
              <details className={s.more}>
                <summary>Outside their usual best months for {monthName} ({groups.outOfSeason.length})</summary>
                <ul className={s.list}>
                  {groups.outOfSeason.map((r) => <PlaceItem key={r.place.id} place={r.place} />)}
                </ul>
              </details>
            )}
            {groups.unrecorded.length > 0 && (
              <details className={s.more}>
                <summary>Season not recorded ({groups.unrecorded.length})</summary>
                <ul className={s.list}>
                  {groups.unrecorded.map((r) => <PlaceItem key={r.place.id} place={r.place} />)}
                </ul>
              </details>
            )}

            <p className={a.callout} role="note">
              Weather, roads, rail and wildlife can’t be promised for any month. Treat this as a starting point for a conversation.
            </p>
            <p>
              <Link
                href={`/plan-your-journey?month=${month}${interest ? `&interest=${encodeURIComponent(interest)}` : ''}`}
                className={a.ctaBtn}
                style={{ background: 'var(--espresso, #2b1d16)', color: 'var(--ivory, #f8f4ec)' }}
              >
                Plan a journey for {monthName}
              </Link>
            </p>
          </>
        ) : (
          <>
            <h2 id="results-h" className={a.h2}>Choose a month</h2>
            <p className={s.muted}>Pick a month above, or read the whole year at a glance below.</p>
          </>
        )}
      </section>

      <section className={s.results} aria-labelledby="glance-h">
        <h2 id="glance-h" className={a.h2}>The year at a glance</h2>
        {pool.length > 0 ? (
          <SeasonTable rows={pool} month={month} />
        ) : (
          <p className={s.muted}>No places match that filter. <Link href="/best-time-to-visit">See every place</Link>.</p>
        )}
      </section>

      {regionNotes.length > 0 && (
        <section className={s.results} aria-labelledby="notes-h">
          <h2 id="notes-h" className={a.h2}>By region</h2>
          <ul className={s.notes}>
            {regionNotes.map((n) => (
              <li key={n.region}><strong>{n.region}</strong>{n.note}</li>
            ))}
          </ul>
        </section>
      )}

      <section className={s.results}>
        <p className={s.muted}>
          Not sure where to begin? Try the <Link href="/travel-style-quiz">travel style quiz</Link> or the{' '}
          <Link href="/plan-your-journey">journey designer</Link>.
        </p>
      </section>
    </div>
  );
}
