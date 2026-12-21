'use client';
import { useEffect, useRef, useState } from 'react';
import type { Journey } from '@/types';
import { JourneyCard } from './JourneyCard';
import { Button } from '@/components/ui/Button';

export function SignatureJourneys({ journeys }: { journeys: Journey[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(20);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = rail.current; if (!el) return;
    const on = () => {
      const max = el.scrollWidth - el.clientWidth;
      setPct(max <= 0 ? 100 : 20 + (el.scrollLeft / max) * 80);
      setEdge({ start: el.scrollLeft < 4, end: el.scrollLeft > max - 4 });
    };
    on(); el.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { el.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  const go = (dir: 1 | -1) => rail.current?.scrollBy({ left: dir * (rail.current.clientWidth * 0.6), behavior: 'smooth' });

  return (
    <section className="section dark" aria-labelledby="sig-h">
      <div className="container">
        <div className="section-head">
          <div className="stack">
            <p className="eyebrow">The signature collection</p>
            <h2 id="sig-h" className="h2">Journeys of <em>Distinction.</em></h2>
            <p className="lead">A selection of private journeys, each a starting point for your own extraordinary escape.</p>
          </div>
          <div className="rail-ctrl">
            <div className="progress" aria-hidden="true"><i style={{ width: `${pct}%` }} /></div>
            <button className="icon-btn" aria-label="Previous journeys" disabled={edge.start} onClick={() => go(-1)}>←</button>
            <button className="icon-btn" aria-label="Next journeys" disabled={edge.end} onClick={() => go(1)}>→</button>
          </div>
        </div>
        <div className="rail" ref={rail} tabIndex={0} role="region" aria-label="Signature journeys, scrollable">
          {journeys.map((j, i) => <JourneyCard key={j.id} journey={j} index={i} />)}
        </div>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '3rem' }}>
          <Button href="/journeys" variant="premium">Explore All Journeys</Button>
          <Button href="/contact?intent=design" variant="secondary">Design Your Own Journey</Button>
        </div>
      </div>
    </section>
  );
}
