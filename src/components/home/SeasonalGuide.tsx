import Link from 'next/link';
import { MONTHS } from '@/lib/designer';
import s from './seasonal.module.css';

export function SeasonalGuide() {
  return (
    <section className={s.section} aria-labelledby="seasonal-h">
      <div className={s.inner}>
        <div>
          <p className={s.eyebrow}>When to go</p>
          <h2 id="seasonal-h" className={s.title}>Every region keeps its own calendar</h2>
          <p className={s.text}>
            Sri Lanka’s seasons differ from coast to hills to ancient cities. Choose a month to see which places
            usually suit it, or let a few questions point the way.
          </p>
          <p><Link href="/travel-style-quiz" className={s.link}>Take the travel style quiz</Link></p>
        </div>
        <ul className={s.months}>
          {MONTHS.map((m, i) => (
            <li key={m}><Link href={`/best-time-to-visit?month=${i + 1}#results`}>{m}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
