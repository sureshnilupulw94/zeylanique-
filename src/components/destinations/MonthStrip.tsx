import { monthsLabel } from '@/lib/designer';
import s from './atlas.module.css';

const LETTERS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];

export function MonthStrip({ months }: { months: number[] }) {
  const label = monthsLabel(months);
  if (!label) return null;
  return (
    <div>
      <ol className={s.cells} role="img" aria-label={`Usually best: ${label}`}>
        {LETTERS.map((l, i) => (
          <li key={i} className={months.includes(i + 1) ? s.cellOn : s.cell}>{l}</li>
        ))}
      </ol>
      <p className={s.stripText}>
        <strong>{label}</strong>. Indicative only; seasons vary by year and we’ll advise on your dates.
      </p>
    </div>
  );
}
