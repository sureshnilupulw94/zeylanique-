'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { MONTH_NAMES } from '@/lib/format';
import { createStore } from '@/lib/persisted-store';

const INTERESTS = [
  ['', 'Not sure yet'], ['culture', 'Culture'], ['wildlife', 'Wildlife'], ['romance', 'Romance'], ['family', 'Family'],
  ['wellness', 'Wellness'], ['tea', 'Tea country'], ['coast', 'Coastal escape'], ['adventure', 'Adventure'], ['luxury', 'Luxury relaxation'],
] as const;
const DURATIONS = [['', 'Flexible'], ['3-5', '3–5 days'], ['6-8', '6–8 days'], ['9-12', '9–12 days'], ['13-16', '13–16 days'], ['17+', '17+ days']] as const;

export const usePrefs = createStore<Record<string, string>>('zq:prefs:v1', {});

export function JourneyFinder() {
  const router = useRouter();
  const [v, setV] = useState({ interest: '', month: '', duration: '', adults: '2', children: '0' });
  const [, setPrefs] = usePrefs();
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => setV({ ...v, [k]: e.target.value });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setPrefs(v);
    const q = new URLSearchParams();
    (Object.entries(v) as [string, string][]).forEach(([k, val]) => { if (val) q.set(k, val); });
    router.push(`/journeys?${q.toString()}`);
  }

  return (
    <div className="finder-wrap">
      <div className="container container--content">
        <form className="finder" onSubmit={submit} aria-label="Journey finder">
          <div className="finder__field">
            <label htmlFor="f-int">What inspires you?</label>
            <select id="f-int" value={v.interest} onChange={set('interest')}>{INTERESTS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
          </div>
          <div className="finder__field">
            <label htmlFor="f-month">When would you like to travel?</label>
            <select id="f-month" value={v.month} onChange={set('month')}>
              <option value="">Undecided</option>
              {MONTH_NAMES.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
            </select>
          </div>
          <div className="finder__field">
            <label htmlFor="f-dur">How long?</label>
            <select id="f-dur" value={v.duration} onChange={set('duration')}>{DURATIONS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
          </div>
          <div className="finder__field">
            <span className="sr-only" id="party">Who is travelling?</span>
            <label htmlFor="f-ad">Who is travelling?</label>
            <div className="party" role="group" aria-labelledby="party">
              <select id="f-ad" aria-label="Adults" value={v.adults} onChange={set('adults')}>{[1,2,3,4,5,6,7,8].map((n) => <option key={n} value={n}>{n} adult{n > 1 ? 's' : ''}</option>)}</select>
              <select aria-label="Children" value={v.children} onChange={set('children')}>{[0,1,2,3,4,5,6].map((n) => <option key={n} value={n}>{n} child{n === 1 ? '' : 'ren'}</option>)}</select>
            </div>
          </div>
          <button type="submit" className="btn btn--primary">Discover My Journey</button>
        </form>
        <p className="finder__note">Suggestions are matched to your interests and preferred length. Availability is confirmed by your travel designer.</p>
      </div>
    </div>
  );
}
