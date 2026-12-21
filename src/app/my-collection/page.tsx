'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useCollection } from '@/lib/collection';
import { journeys } from '@/data/journeys';
import { destinationById } from '@/data/destinations';
import { Button } from '@/components/ui/Button';

export default function MyCollection() {
  const { items, remove, clear } = useCollection();
  const [confirm, setConfirm] = useState(false);
  const js = items.filter((i) => i.kind === 'journey').map((i) => journeys.find((j) => j.id === i.id)).filter(Boolean);
  const ds = items.filter((i) => i.kind === 'destination').map((i) => destinationById(i.id)).filter(Boolean);
  const stops = ds.map((d) => d!.id).join(',');

  return (
    <section className="section page-top">
      <div className="container container--content">
        <h1 className="h2">My <em>Collection</em></h1>
        {items.length === 0 ? (
          <div className="empty">
            <h2 className="h3">Your collection awaits.</h2>
            <p className="lead">Save the destinations and journeys that inspire you, and we’ll help bring them together.</p>
            <Button href="/journeys">Explore journeys</Button>
          </div>
        ) : (
          <div className="stack" style={{ marginTop: '2rem' }}>
            {js.length > 0 && <><h2 className="serif" style={{ fontSize: '1.8rem' }}>Journeys</h2>
              <ul>{js.map((j) => <li key={j!.id} className="route-list"><div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '.8rem 0', borderBottom: '1px solid var(--ivory-300)' }}>
                <Link href={`/journeys/${j!.slug}`} style={{ flex: 1 }}>{j!.name} · {j!.days} days</Link>
                <button className="chip" onClick={() => remove('journey', j!.id)}>Remove</button></div></li>)}</ul></>}
            {ds.length > 0 && <><h2 className="serif" style={{ fontSize: '1.8rem' }}>Destinations</h2>
              <ul>{ds.map((d) => <li key={d!.id}><div style={{ display: 'flex', gap: '1rem', alignItems: 'center', padding: '.8rem 0', borderBottom: '1px solid var(--ivory-300)' }}>
                <span style={{ flex: 1 }}>{d!.name} <span className="note">· {d!.region}</span></span>
                <button className="chip" onClick={() => remove('destination', d!.id)}>Remove</button></div></li>)}</ul></>}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '2rem' }}>
              <Button href={`/contact?intent=design${stops ? `&stops=${stops}` : ''}${js[0] ? `&journey=${js[0]!.id}` : ''}`}>Create a journey from my collection</Button>
              {confirm
                ? <><button className="btn btn--primary" onClick={() => { clear(); setConfirm(false); }}>Yes, clear everything</button><button className="btn btn--secondary" onClick={() => setConfirm(false)}>Keep it</button></>
                : <button className="btn btn--secondary" onClick={() => setConfirm(true)}>Clear collection</button>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
