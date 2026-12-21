import Link from 'next/link';
import { MONTHS, monthsLabel } from '@/lib/designer';
import { countByMonth } from '@/lib/seasons';
import s from './seasons.module.css';

type Row = { id: string; name: string; months: number[] };

export function SeasonTable({ rows, month }: { rows: Row[]; month: number | null }) {
  const counts = countByMonth(rows);
  return (
    <div className={s.scroll} role="region" aria-label="Year at a glance. Scrolls sideways on small screens." tabIndex={0}>
      <table className={s.table}>
        <caption className={s.srOnly}>
          Months in which each place is usually at its best. Indicative only; seasons vary by year.
        </caption>
        <thead>
          <tr>
            <th scope="col" className={s.corner}>Place</th>
            {MONTHS.map((m, i) => (
              <th key={m} scope="col" className={i + 1 === month ? s.selCol : undefined}>
                <span aria-hidden="true">{m.slice(0, 3)}</span>
                <span className={s.srOnly}>{m}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id}>
              <th scope="row" className={s.rowHead}>
                <Link href={`/destinations/${r.id}`}>{r.name}</Link>
                {r.months.length === 0 && <span className={s.na}>Season not recorded</span>}
                {r.months.length > 0 && <span className={s.srOnly}>. Usually best: {monthsLabel(r.months)}</span>}
              </th>
              {MONTHS.map((m, i) => (
                <td key={m} className={i + 1 === month ? s.selCol : undefined}>
                  {r.months.includes(i + 1) && <span className={s.dot} role="img" aria-label="Usually good" />}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" className={s.rowHead}>Places usually good</th>
            {counts.map((n, i) => (
              <td key={i} className={i + 1 === month ? s.selCol : undefined}>{n}</td>
            ))}
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
