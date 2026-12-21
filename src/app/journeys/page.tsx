import type { Metadata } from 'next';
import { publishedJourneys } from '@/data/journeys';
import { rankJourneys, parseDuration, seasonFit } from '@/lib/matching';
import { MONTH_NAMES } from '@/lib/format';
import { JourneyCard } from '@/components/home/JourneyCard';
import { Button } from '@/components/ui/Button';
import type { Interest } from '@/types';

export const metadata: Metadata = { title: 'Private Journeys Through Sri Lanka', description: 'Signature private journeys through Sri Lanka, each a starting point for your own.' };

export default function Journeys({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const interests = (searchParams.interest ?? '').split(',').filter(Boolean) as Interest[];
  const duration = parseDuration(searchParams.duration);
  const month = Number(searchParams.month) || undefined;
  const filtering = interests.length > 0 || !!duration;
  const matches = rankJourneys(publishedJourneys, { interests, duration, month });

  const noteFor = (id: string, reasons: string[]) => {
    const j = publishedJourneys.find((x) => x.id === id)!;
    const parts = [...reasons];
    if (month) {
      const fit = seasonFit(j, month);
      parts.push(fit >= 0.75 ? `Most stops are typically at their best in ${MONTH_NAMES[month - 1]}`
        : fit >= 0.4 ? `Some stops are less settled in ${MONTH_NAMES[month - 1]}; we would tailor the route`
        : `${MONTH_NAMES[month - 1]} is not typically ideal for much of this route; we can suggest alternatives`);
    }
    return parts.join('. ') || undefined;
  };

  return (
    <section className="section page-top light">
      <div className="container">
        <nav className="crumbs" style={{ color: 'var(--text-muted)' }} aria-label="Breadcrumb"><a href="/">Home</a> / Journeys</nav>
        <h1 className="h2">{filtering ? <>Journeys <em>for you.</em></> : <>Journeys of <em>Distinction.</em></>}</h1>
        <p className="lead" style={{ margin: '1rem 0 3rem' }}>
          {filtering ? 'Matched to your interests and preferred length. Every journey can be adjusted.' : 'Private journeys, each a starting point for your own.'}
        </p>
        {matches.length > 0 ? (
          <div className="grid-results">
            {matches.map((m, i) => <JourneyCard key={m.journey.id} journey={m.journey} index={i} note={noteFor(m.journey.id, m.reasons)} />)}
          </div>
        ) : (
          <div className="empty">
            <h2 className="h3">Let’s discover another possibility.</h2>
            <p className="lead">Try adjusting your preferences, or allow us to create a bespoke recommendation.</p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Button href="/journeys" variant="secondary">View all journeys</Button>
              <Button href="/contact?intent=design">Create something bespoke</Button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
