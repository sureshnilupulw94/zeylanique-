'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArtPicture } from '@/components/ui/ArtPicture';
import { Choice } from '@/components/ui/Choice';
import type { JourneyLite, Place } from '@/lib/atlas';
import { PACES, suggestPlaces } from '@/lib/designer';
import {
  QUESTIONS, activeThemeIds, emptyChoices, rankByOverlap, resolveInterests, sanitiseChoices, scoreQuiz, themeById,
  type Choices,
} from '@/lib/quiz';
import s from './quiz.module.css';

const KEY = 'zq:quiz:v1';

type Props = {
  places: Place[];
  interests: { id: string; label: string }[];
  journeys: JourneyLite[];
};

export function Quiz({ places, interests, journeys }: Props) {
  const total = QUESTIONS.length;
  const [choices, setChoices] = useState<Choices>(() => emptyChoices());
  const [step, setStep] = useState(0); // 0..total-1 are questions, total is the result
  const [ready, setReady] = useState(false);
  const [persists, setPersists] = useState(true);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const saved = (JSON.parse(raw) ?? {}) as { c?: unknown; s?: unknown };
        setChoices(sanitiseChoices(saved.c));
        const st = typeof saved.s === 'number' && Number.isInteger(saved.s) ? saved.s : 0;
        setStep(Math.min(total, Math.max(0, st)));
      }
    } catch {
      setPersists(false);
    }
    setReady(true);
  }, [total]);

  useEffect(() => {
    if (!ready) return;
    try {
      if (step === 0 && choices.every((c) => c === null)) window.localStorage.removeItem(KEY);
      else window.localStorage.setItem(KEY, JSON.stringify({ c: choices, s: step }));
    } catch {
      setPersists(false);
    }
  }, [choices, step, ready]);

  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    headingRef.current?.focus();
  }, [step]);

  const interestIds = useMemo(() => interests.map((i) => i.id), [interests]);
  const labelOf = useMemo(() => {
    const m = new Map(interests.map((i) => [i.id, i.label]));
    return (id: string) => m.get(id) ?? id;
  }, [interests]);
  const active = useMemo(() => activeThemeIds(interestIds), [interestIds]);
  const result = useMemo(() => scoreQuiz(QUESTIONS, choices, active), [choices, active]);
  const lead = result.ranked.slice(0, 2);
  const matched = useMemo(
    () => resolveInterests(result.ranked.slice(0, 2).map((t) => t.id), interestIds),
    [result, interestIds],
  );
  const suggested = useMemo(
    () => suggestPlaces(places, { interests: matched, month: null }).filter((r) => r.matches.length > 0).slice(0, 6),
    [places, matched],
  );
  const journeyMatches = useMemo(() => rankByOverlap(journeys, matched).slice(0, 3), [journeys, matched]);

  const planHref = useMemo(() => {
    const q = new URLSearchParams();
    if (matched.length) q.set('interest', matched.join(','));
    const top = suggested.slice(0, 3).map((r) => r.place.id);
    if (top.length) q.set('place', top.join(','));
    const qs = q.toString();
    return `/plan-your-journey${qs ? `?${qs}` : ''}`;
  }, [matched, suggested]);

  const headingId = 'quiz-heading';
  const isResult = step === total;
  const q = isResult ? null : QUESTIONS[step];
  const top = lead[0]?.points ?? 1;
  const primary = lead[0] ? themeById(lead[0].id) : null;
  const secondary = lead[1] ? themeById(lead[1].id) : null;
  const pace = PACES.find((p) => p.id === result.pace);

  const choose = (index: number) => setChoices((c) => c.map((v, i) => (i === step ? index : v)));
  const retake = () => { setChoices(emptyChoices()); setStep(0); };

  return (
    <div className={s.wrap}>
      {!isResult && (
        <div className={s.progress}>
          <p className={s.count}>Question {step + 1} of {total}</p>
          <div className={s.bar} aria-hidden="true"><span style={{ width: `${((step + 1) / total) * 100}%` }} /></div>
        </div>
      )}

      {q && (
        <section aria-labelledby={headingId}>
          <h2 id={headingId} ref={headingRef} tabIndex={-1} className={s.heading}>{q.title}</h2>
          {q.lead && <p className={s.lead}>{q.lead}</p>}
          <div role="radiogroup" aria-labelledby={headingId} className={s.choices}>
            {q.answers.map((a, i) => (
              <Choice key={a.id} type="radio" name={q.id} label={a.label} checked={choices[step] === i} onChange={() => choose(i)} />
            ))}
          </div>
          <div className={s.actions}>
            {step > 0 && <button type="button" className={s.ghost} onClick={() => setStep(step - 1)}>Back</button>}
            <button type="button" className={s.primary} onClick={() => setStep(step + 1)}>
              {step === total - 1 ? 'See my result' : choices[step] === null ? 'Skip this question' : 'Continue'}
            </button>
          </div>
          {persists && <p className={s.fine}>Your answers are kept on this device only, so you can return to them.</p>}
        </section>
      )}

      {isResult && (
        <section aria-labelledby={headingId} className={s.result}>
          {primary ? (
            <>
              <p className={s.count}>Your travel style</p>
              <h2 id={headingId} ref={headingRef} tabIndex={-1} className={s.heading}>{primary.profile}</h2>
              <p className={s.lead}>
                {primary.blurb}
                {secondary && <> There is also a pull towards {secondary.label.toLowerCase()}.</>}
              </p>
              {pace && <p className={s.lead}>You chose a {pace.label.toLowerCase()} pace. {pace.hint}</p>}
              <ArtPicture scene={primary.scene} />

              <h3 className={s.h3}>How we got this</h3>
              <p className={s.lead}>
                Each answer adds points to one or two themes, and the result is simply the highest totals. It is a
                tally, not artificial intelligence and not a prediction. You answered {result.answered} of {total}{' '}
                questions. Where two themes tie, we list them in a fixed order.
              </p>
              <ul className={s.tally}>
                {result.ranked.map((t) => (
                  <li key={t.id}>
                    <span className={s.tallyName}>{themeById(t.id).label}</span>
                    <span className={s.tallyBar} aria-hidden="true"><span style={{ width: `${(t.points / top) * 100}%` }} /></span>
                    <span className={s.tallyNum}>
                      {t.points} {t.points === 1 ? 'point' : 'points'} from {t.from} {t.from === 1 ? 'answer' : 'answers'}
                    </span>
                  </li>
                ))}
              </ul>
              {matched.length > 0 && (
                <p className={s.fine}>Interests matched in our destinations: {matched.map(labelOf).join(', ')}.</p>
              )}

              {suggested.length > 0 && (
                <>
                  <h3 className={s.h3}>Places you might enjoy</h3>
                  <ul className={s.items}>
                    {suggested.map(({ place, matches }) => (
                      <li key={place.id}>
                        <Link href={`/destinations/${place.id}`}>{place.name}</Link>
                        <span>{place.region ? `${place.region}. ` : ''}Matches: {matches.map(labelOf).join(', ')}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <h3 className={s.h3}>Signature journeys</h3>
              {journeyMatches.length > 0 ? (
                <ul className={s.items}>
                  {journeyMatches.map(({ item, shared }) => (
                    <li key={item.slug}>
                      <Link href={`/journeys/${item.slug}`}>{item.title}</Link>
                      <span>Shares: {shared.map(labelOf).join(', ')}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={s.lead}>None of our signature journeys overlaps closely with this. We would design yours from scratch.</p>
              )}

              <div className={s.actions}>
                <Link href={planHref} className={s.primary}>Plan a journey from this</Link>
                <Link href="/best-time-to-visit" className={s.ghost}>When to go</Link>
                <button type="button" className={s.ghost} onClick={retake}>Retake the quiz</button>
              </div>
              <p className={s.fine}>Nothing has been sent or saved to our servers, and no email address is needed.</p>
            </>
          ) : (
            <>
              <h2 id={headingId} ref={headingRef} tabIndex={-1} className={s.heading}>We need a few answers first</h2>
              <p className={s.lead}>Every question was skipped, so there is nothing to tally yet.</p>
              <div className={s.actions}>
                <button type="button" className={s.primary} onClick={retake}>Start the quiz</button>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
