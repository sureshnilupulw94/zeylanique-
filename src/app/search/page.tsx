import type { Metadata } from 'next';
import Link from 'next/link';
import { SearchBox } from '@/components/search/SearchBox';
import { MONTHS } from '@/lib/designer';
import { MAX_QUERY, monthIntent, search, type SearchKind } from '@/lib/search';
import { searchIndex } from '@/lib/search-index';
import a from '@/components/destinations/atlas.module.css';
import s from '@/components/search/search.module.css';

export const metadata: Metadata = {
  title: 'Search',
  robots: { index: false, follow: true },
};

const GROUPS: { kind: SearchKind; label: string }[] = [
  { kind: 'journey', label: 'Journeys' },
  { kind: 'destination', label: 'Destinations' },
  { kind: 'theme', label: 'Themes' },
  { kind: 'page', label: 'Pages' },
];

export default function SearchPage({ searchParams }: { searchParams: { q?: string | string[] } }) {
  const raw = (Array.isArray(searchParams.q) ? searchParams.q[0] : searchParams.q) ?? '';
  const q = raw.slice(0, MAX_QUERY).trim();
  const hits = q ? search(searchIndex(), q) : [];
  const month = q ? monthIntent(q) : null;

  return (
    <div className={a.page}>
      <header className={a.head}>
        <p className={a.eyebrow}>Search</p>
        <h1 className={a.title}>Find a place, a journey or an idea</h1>
        <SearchBox defaultValue={q} />
      </header>

      {month && (
        <p className={s.hint} role="note">
          Planning around {MONTHS[month - 1]}?{' '}
          <Link href={`/best-time-to-visit?month=${month}#results`}>See which places usually suit {MONTHS[month - 1]}</Link>.
        </p>
      )}

      {!q && <p>Try “tea”, “Galle”, “train” or a month.</p>}

      {q && (
        <div role="status" aria-live="polite">
          {hits.length > 0 ? (
            <p>{hits.length} {hits.length === 1 ? 'result' : 'results'} for “{q}”.</p>
          ) : (
            <div className={s.group}>
              <h2 className={a.h2}>Let’s discover another possibility.</h2>
              <p>
                Nothing matched “{q}”. Try a place or a theme, or browse <Link href="/destinations">destinations</Link>,{' '}
                <Link href="/journeys">journeys</Link> or <Link href="/best-time-to-visit">the best time to visit</Link>. You
                can also <Link href="/plan-your-journey">tell us what you have in mind</Link>.
              </p>
            </div>
          )}
        </div>
      )}

      {GROUPS.map(({ kind, label }) => {
        const group = hits.filter((h) => h.entry.kind === kind);
        if (!group.length) return null;
        return (
          <section key={kind} className={s.group} aria-labelledby={`g-${kind}`}>
            <h2 id={`g-${kind}`} className={s.kind}>{label}</h2>
            <ul className={s.list}>
              {group.map(({ entry }) => (
                <li key={entry.id} className={s.item}>
                  <Link href={entry.url}>{entry.title}</Link>
                  {entry.summary && <span>{entry.summary}</span>}
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
