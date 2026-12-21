'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { destinations } from '@/data/destinations';
import { publishedJourneys } from '@/data/journeys';
import { coastline } from '@/data/coast';
import { formatMonths } from '@/lib/format';
import { createStore } from '@/lib/persisted-store';
import { HeartButton } from '@/components/ui/HeartButton';
import { MediaFrame } from '@/components/ui/MediaFrame';
import type { Destination, Interest, SceneKey } from '@/types';

const S = 160, px = (lng: number) => (lng - 79.45) * S, py = (lat: number) => (10 - lat) * S;
const useRoute = createStore<string[]>('zq:route:v1', []);
const LABELS: Record<string, string> = { culture: 'Culture & Heritage', wildlife: 'Wildlife', coast: 'Coast', tea: 'Tea Country', wellness: 'Wellness', culinary: 'Culinary', adventure: 'Adventure', romance: 'Romantic', family: 'Family' };
const SCENE: Record<string, SceneKey> = { culture: 'rock', wildlife: 'wildlife', coast: 'coast', tea: 'tea', wellness: 'wellness', culinary: 'dusk', adventure: 'trail', romance: 'dusk', family: 'coast' };

function km(a: Destination, b: Destination) {
  const r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

export function IslandAtlas() {
  const [filter, setFilter] = useState<'all' | Interest>('all');
  const [selId, setSelId] = useState('sigiriya');
  const [route, setRoute] = useRoute();
  const sel = destinations.find((d) => d.id === selId)!;

  const filters = useMemo(() => {
    const present = new Set(destinations.flatMap((d) => d.interests));
    return (Object.keys(LABELS) as Interest[]).filter((k) => present.has(k));
  }, []);
  const nearby = useMemo(() => destinations.filter((d) => d.id !== sel.id).sort((a, b) => km(sel, a) - km(sel, b)).slice(0, 3), [sel]);
  const featuring = publishedJourneys.filter((j) => j.stops.includes(sel.id));
  const inRoute = route.includes(sel.id);
  const routeDests = route.map((id) => destinations.find((d) => d.id === id)!).filter(Boolean);
  const points = routeDests.map((d) => `${px(d.lng).toFixed(1)},${py(d.lat).toFixed(1)}`).join(' ');
  const move = (i: number, dir: -1 | 1) => setRoute((r) => { const n = [...r]; [n[i], n[i + dir]] = [n[i + dir], n[i]]; return n; });
  const coastPath = coastline.map(([la, ln], i) => `${i ? 'L' : 'M'}${px(ln).toFixed(1)} ${py(la).toFixed(1)}`).join(' ') + 'Z';
  const mainScene = SCENE[sel.interests[0]] ?? 'rock';

  return (
    <section id="atlas" className="section" aria-labelledby="atlas-h">
      <div className="container">
        <p className="eyebrow">The island atlas</p>
        <h2 id="atlas-h" className="h2" style={{ marginTop: '1rem', maxWidth: '18ch' }}>Beyond the usual circuit, <em>the whole of Lanka.</em></h2>
        <p className="lead" style={{ marginTop: '1.2rem' }}>From ancient kingdoms and mist-covered mountains to unhurried coastal towns, explore an island of extraordinary possibilities.</p>

        <div className="chips" role="group" aria-label="Filter destinations" style={{ marginTop: '2.5rem' }}>
          <button className="chip" aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All destinations</button>
          {filters.map((f) => <button key={f} className="chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>{LABELS[f]}</button>)}
        </div>

        <div className="atlas">
          <div className="atlas__map">
            <svg viewBox="0 0 430 700" role="group" aria-label="Illustrated map of Sri Lanka. A list of the same destinations follows below.">
              <path className="coast" d={coastPath} />
              {routeDests.length > 1 && <polyline key={route.join('-')} className="route-line" pathLength={1} points={points} />}
              {destinations.map((d) => {
                const dim = filter !== 'all' && !d.interests.includes(filter);
                const selected = d.id === selId;
                return (
                  <g key={d.id} className="marker" data-selected={selected} data-dim={dim} role="button" tabIndex={dim ? -1 : 0}
                    aria-label={`${d.name}, ${d.region}`} aria-pressed={selected}
                    onClick={() => setSelId(d.id)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSelId(d.id); } }}>
                    <circle r="13" cx={px(d.lng)} cy={py(d.lat)} fill="transparent" />
                    <circle className="dot" r={selected ? 7 : 4.5} cx={px(d.lng)} cy={py(d.lat)} />
                    {(selected || route.includes(d.id)) && <text x={px(d.lng) + 11} y={py(d.lat) + 4}>{d.name}</text>}
                  </g>
                );
              })}
              <g transform="translate(372 56)" fill="none" stroke="url(#zq-gold)" strokeWidth="1.1" aria-hidden="true">
                <circle r="20" /><path d="M0 -26 L5 0 L0 26 L-5 0Z" /><path d="M-26 0 L0 -5 L26 0 L0 5Z" opacity=".6" />
                <text y="-32" textAnchor="middle" fontSize="10" fill="var(--espresso-900)" stroke="none">N</text>
              </g>
            </svg>
            <p className="note" style={{ padding: '.2rem .6rem' }}>Schematic map. Routes are illustrative connectors between stops, not driving directions or travel times.</p>
          </div>

          <div>
            <article className="panel" aria-live="polite">
              <div className="panel__img"><MediaFrame media={{ alt: `${sel.name}, illustrative artwork`, scene: mainScene }} sizes="(max-width:960px) 100vw, 40vw" /><HeartButton kind="destination" id={sel.id} label={sel.name} /></div>
              <div className="panel__body">
                <p className="eyebrow">{sel.region}</p>
                <h3 className="h3">{sel.name}</h3>
                <p>{sel.blurb}</p>
                <dl className="facts">
                  <div><dt>Typically best</dt><dd>{formatMonths(sel.bestMonths)}</dd></div>
                  <div><dt>Suggested stay</dt><dd>{sel.nights}</dd></div>
                  <div><dt>Experiences</dt><dd>{sel.interests.map((i) => LABELS[i]).join(', ')}</dd></div>
                  <div><dt>Nearby</dt><dd>{nearby.map((n) => n.name).join(', ')}</dd></div>
                </dl>
                {featuring.length > 0 && <p className="note">Featured in: {featuring.map((j, i) => <span key={j.id}>{i > 0 && ', '}<Link href={`/journeys/${j.slug}`}>{j.name}</Link></span>)}</p>}
                <p className="note">Seasons are indicative; weather and wildlife can never be guaranteed.</p>
                <button className={`btn ${inRoute ? 'btn--secondary' : 'btn--primary'}`} onClick={() => setRoute((r) => inRoute ? r.filter((x) => x !== sel.id) : [...r, sel.id])}>
                  {inRoute ? 'Remove from My Journey' : 'Add to My Journey'}
                </button>
              </div>
            </article>

            {routeDests.length > 0 && (
              <div className="panel" style={{ marginTop: '1.5rem', padding: '1.4rem 1.8rem' }}>
                <h3 className="serif" style={{ fontSize: '1.5rem' }}>My Journey, {routeDests.length} stop{routeDests.length > 1 ? 's' : ''}</h3>
                <ol className="route-list">
                  {routeDests.map((d, i) => (
                    <li key={d.id}>
                      <span>{i + 1}. {d.name} <em className="note">({d.nights})</em></span>
                      <button className="mini" aria-label={`Move ${d.name} earlier`} disabled={i === 0} onClick={() => move(i, -1)}>↑</button>
                      <button className="mini" aria-label={`Move ${d.name} later`} disabled={i === routeDests.length - 1} onClick={() => move(i, 1)}>↓</button>
                      <button className="mini" aria-label={`Remove ${d.name}`} onClick={() => setRoute((r) => r.filter((x) => x !== d.id))}>×</button>
                    </li>
                  ))}
                </ol>
                <div style={{ marginTop: '1.2rem' }}><Link className="btn btn--primary" href={`/contact?intent=design&stops=${route.join(',')}`}>Plan with these stops</Link></div>
              </div>
            )}
          </div>
        </div>

        <details style={{ marginTop: '2rem' }}>
          <summary>All destinations as a list</summary>
          <ul className="atlas__list">{destinations.map((d) => <li key={d.id}><button onClick={() => setSelId(d.id)}>{d.name}</button></li>)}</ul>
        </details>
      </div>
    </section>
  );
}
