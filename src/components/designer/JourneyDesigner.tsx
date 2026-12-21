'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  LENGTHS, MONTHS, PACES, PARTIES, STAYS, briefToMessage, emptyBrief,
  monthsLabel, sanitiseBrief, suggestPlaces, summarise, type Brief,
} from '@/lib/designer';
import type { Place } from '@/lib/atlas';
import s from './designer.module.css';

const STORAGE_KEY = 'zq:design:v1';
const PREVIEW = 12;

const STEPS = [
  { nav: 'Travellers', title: 'Who is travelling?', lead: 'A rough picture is enough. You can add ages and details in the enquiry form.' },
  { nav: 'Timing', title: 'When would you like to go?', lead: 'Sri Lanka’s seasons differ by coast and region, so the best month depends on where you go. We’ll talk it through.' },
  { nav: 'Interests', title: 'What draws you to Sri Lanka?', lead: 'Choose as many as you like.' },
  { nav: 'Pace', title: 'How should the days feel?', lead: 'There is no right answer, only the one that suits you.' },
  { nav: 'Stays', title: 'Where would you like to stay?', lead: 'We’ll suggest actual places once we know what you enjoy.' },
  { nav: 'Places', title: 'Any places already in mind?', lead: 'Optional. Suggestions follow your interests and month. Seasons shown are indicative and vary year to year.' },
  { nav: 'Review', title: 'Your brief', lead: 'Check it over, change anything, then send it to us through the enquiry form.' },
] as const;
const LAST = STEPS.length - 1;

type Props = {
  places: Place[];
  interests: { id: string; label: string }[];
  seed: { interests: string[]; month: number | null; places: string[] };
};

const toggle = <T extends string>(list: T[], id: T) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
const range = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

function Choice({
  type, name, checked, onChange, label, hint, note,
}: {
  type: 'radio' | 'checkbox';
  name: string;
  checked: boolean;
  onChange: () => void;
  label: string;
  hint?: string;
  note?: string;
}) {
  return (
    <label className={`${s.choice} ${type === 'radio' ? s.radio : ''}`}>
      <input type={type} name={name} checked={checked} onChange={onChange} />
      <span className={s.mark} aria-hidden="true" />
      <span className={s.choiceBody}>
        <span className={s.choiceLabel}>{label}</span>
        {hint && <span className={s.hint}>{hint}</span>}
        {note && <span className={s.note}>{note}</span>}
      </span>
    </label>
  );
}

export function JourneyDesigner({ places, interests, seed }: Props) {
  const [brief, setBrief] = useState<Brief>(emptyBrief);
  const [step, setStep] = useState(0);
  const [ready, setReady] = useState(false);
  const [persists, setPersists] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [copy, setCopy] = useState<'idle' | 'done' | 'failed'>('idle');
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  const valid = useMemo(
    () => ({ interests: interests.map((i) => i.id), places: places.map((p) => p.id) }),
    [interests, places],
  );
  const labels = useMemo(() => {
    const iMap = new Map(interests.map((i) => [i.id, i.label]));
    const pMap = new Map(places.map((p) => [p.id, p.name]));
    return { interest: (id: string) => iMap.get(id) ?? id, place: (id: string) => pMap.get(id) ?? id };
  }, [interests, places]);

  // Load once on the client. Stored answers first, then anything arriving via the URL.
  useEffect(() => {
    let next = emptyBrief;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) next = sanitiseBrief(JSON.parse(stored), valid);
    } catch {
      setPersists(false);
    }
    if (seed.interests.length) next = { ...next, interests: seed.interests };
    if (seed.month) next = { ...next, month: seed.month };
    if (seed.places.length) next = { ...next, places: [...new Set([...next.places, ...seed.places])] };
    setBrief(next);
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(brief));
    } catch {
      setPersists(false);
    }
  }, [brief, ready]);

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    headingRef.current?.focus();
    setCopy('idle');
  }, [step]);

  const set = (patch: Partial<Brief>) => setBrief((b) => ({ ...b, ...patch }));
  const go = (n: number) => setStep(Math.min(LAST, Math.max(0, n)));

  const ranked = useMemo(
    () => suggestPlaces(places, { interests: brief.interests, month: brief.month }),
    [places, brief.interests, brief.month],
  );
  const visible = showAll ? ranked : ranked.filter((r, i) => i < PREVIEW || brief.places.includes(r.place.id));

  const nights = useMemo(() => {
    const chosen = brief.places.map((id) => places.find((p) => p.id === id)).filter((p): p is Place => !!p);
    const known = chosen.filter((p) => p.nights !== null);
    return { total: known.reduce((n, p) => n + (p.nights ?? 0), 0), complete: known.length === chosen.length, count: chosen.length };
  }, [brief.places, places]);

  const message = useMemo(() => briefToMessage(brief, labels), [brief, labels]);
  const contactHref = `/contact?intent=design&brief=${encodeURIComponent(message)}`;
  const rows = summarise(brief, labels);

  async function copyBrief() {
    try {
      await navigator.clipboard.writeText(message);
      setCopy('done');
    } catch {
      setCopy('failed');
    }
  }

  function startAgain() {
    setBrief(emptyBrief);
    setShowAll(false);
    go(0);
  }

  const info = STEPS[step];
  const headingId = 'designer-heading';
  const monthName = brief.month ? MONTHS[brief.month - 1] : null;

  return (
    <div className={s.wrap}>
      <div className={s.progress}>
        <p className={s.count}>Step {step + 1} of {STEPS.length}</p>
        <div className={s.bar} aria-hidden="true"><span style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} /></div>
        <nav aria-label="Steps" className={s.stepNav}>
          <ol>
            {STEPS.map((st, i) => (
              <li key={st.nav}>
                <button type="button" onClick={() => go(i)} aria-current={i === step ? 'step' : undefined} className={i === step ? s.stepOn : undefined}>
                  {st.nav}
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <section className={s.panel} aria-labelledby={headingId}>
        <h2 id={headingId} ref={headingRef} tabIndex={-1} className={s.heading}>{info.title}</h2>
        <p className={s.lead}>{info.lead}</p>

        {step === 0 && (
          <>
            <div role="radiogroup" aria-labelledby={headingId} className={s.choices}>
              {PARTIES.map((p) => (
                <Choice key={p.id} type="radio" name="party" label={p.label} checked={brief.party === p.id} onChange={() => set({ party: p.id })} />
              ))}
            </div>
            <div className={s.pair}>
              <label className={s.field}>
                <span>Adults</span>
                <select value={brief.adults} onChange={(e) => set({ adults: Number(e.target.value) })}>
                  {range(1, 20).map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </label>
              <label className={s.field}>
                <span>Children</span>
                <select value={brief.children} onChange={(e) => set({ children: Number(e.target.value) })}>
                  {range(0, 10).map((n) => <option key={n} value={n}>{n}</option>)}
                </select>
              </label>
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <div className={s.pair}>
              <label className={s.field}>
                <span>Month of travel</span>
                <select value={brief.month ?? ''} onChange={(e) => set({ month: e.target.value ? Number(e.target.value) : null })}>
                  <option value="">Not sure yet</option>
                  {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
                </select>
              </label>
            </div>
            <div className={s.choices}>
              <Choice type="checkbox" name="flexible" label="My dates are flexible" checked={brief.flexibleDates} onChange={() => set({ flexibleDates: !brief.flexibleDates })} />
            </div>
            <p id="designer-length" className={s.subhead}>How long are you thinking?</p>
            <div role="radiogroup" aria-labelledby="designer-length" className={s.choices}>
              {LENGTHS.map((l) => (
                <Choice key={l.id} type="radio" name="length" label={l.label} checked={brief.length === l.id} onChange={() => set({ length: l.id })} />
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <div role="group" aria-labelledby={headingId} className={s.choices}>
            {interests.map((i) => (
              <Choice key={i.id} type="checkbox" name="interest" label={i.label} checked={brief.interests.includes(i.id)} onChange={() => set({ interests: toggle(brief.interests, i.id) })} />
            ))}
          </div>
        )}

        {step === 3 && (
          <div role="radiogroup" aria-labelledby={headingId} className={s.choices}>
            {PACES.map((p) => (
              <Choice key={p.id} type="radio" name="pace" label={p.label} hint={p.hint} checked={brief.pace === p.id} onChange={() => set({ pace: p.id })} />
            ))}
          </div>
        )}

        {step === 4 && (
          <div role="group" aria-labelledby={headingId} className={s.choices}>
            {STAYS.map((x) => (
              <Choice key={x.id} type="checkbox" name="stay" label={x.label} checked={brief.stays.includes(x.id)} onChange={() => set({ stays: toggle(brief.stays, x.id) })} />
            ))}
          </div>
        )}

        {step === 5 && (
          <>
            <div role="group" aria-labelledby={headingId} className={s.placeList}>
              {visible.map(({ place, matches, seasonal }) => {
                const months = monthsLabel(place.months);
                const bits = [
                  matches.length ? `Matches: ${matches.map(labels.interest).join(', ')}` : null,
                  seasonal === true && monthName ? `Usually good in ${monthName}` : null,
                  seasonal === false && monthName ? `Outside its usual best months for ${monthName}` : null,
                  seasonal === null && months ? `Usually best: ${months}` : null,
                ].filter(Boolean);
                return (
                  <Choice
                    key={place.id}
                    type="checkbox"
                    name="place"
                    label={place.name}
                    hint={place.region ?? undefined}
                    note={bits.join(' · ') || undefined}
                    checked={brief.places.includes(place.id)}
                    onChange={() => set({ places: toggle(brief.places, place.id) })}
                  />
                );
              })}
            </div>
            {ranked.length > PREVIEW && (
              <button type="button" className={s.ghost} aria-expanded={showAll} onClick={() => setShowAll((v) => !v)}>
                {showAll ? 'Show fewer places' : `Show all ${ranked.length} places`}
              </button>
            )}
            {nights.count > 0 && nights.total > 0 && (
              <p className={s.status} role="status">
                Your choices suggest {nights.complete ? 'about' : 'at least'} {nights.total} nights in total, before travel
                between them. We’ll fit this to your dates.
              </p>
            )}
          </>
        )}

        {step === LAST && (
          <>
            <dl className={s.summary}>
              {rows.map((r) => (
                <div key={r.label} className={s.summaryRow}>
                  <dt>{r.label}</dt>
                  <dd>{r.value ?? <span className={s.muted}>Not chosen</span>}</dd>
                  <button type="button" className={s.edit} onClick={() => go(r.step)} aria-label={`Edit ${r.label.toLowerCase()}`}>Edit</button>
                </div>
              ))}
            </dl>

            <label className={s.field}>
              <span>Your brief, as it will arrive in the enquiry form</span>
              <textarea readOnly rows={Math.min(12, rows.length + 3)} value={message} onFocus={(e) => e.currentTarget.select()} />
            </label>

            <div className={s.actions}>
              <Link href={contactHref} className={s.primary}>Continue to the enquiry form</Link>
              <button type="button" className={s.ghost} onClick={copyBrief}>Copy brief</button>
              <button type="button" className={s.ghost} onClick={startAgain}>Start again</button>
            </div>
            <p className={s.status} role="status">
              {copy === 'done' && 'Brief copied.'}
              {copy === 'failed' && 'Couldn’t copy automatically. Select the text above and copy it instead.'}
            </p>
            <p className={s.fine}>
              Nothing has been sent. You’ll review and submit your enquiry on the next page.
              {persists && ' Your answers are kept on this device so you can come back to them.'}
            </p>
          </>
        )}

        {step < LAST && (
          <div className={s.actions}>
            {step > 0 && <button type="button" className={s.ghost} onClick={() => go(step - 1)}>Back</button>}
            <button type="button" className={s.primary} onClick={() => go(step + 1)}>
              {step === LAST - 1 ? 'Review your brief' : 'Continue'}
            </button>
          </div>
        )}
        {step === LAST && (
          <div className={s.actions}>
            <button type="button" className={s.ghost} onClick={() => go(step - 1)}>Back</button>
          </div>
        )}
      </section>
    </div>
  );
}
