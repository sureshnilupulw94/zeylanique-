import type { Journey } from '@/types';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
export const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];

export function formatMonths(months: number[]): string {
  const set = new Set(months);
  if (set.size === 12) return 'Year-round';
  const out: string[] = [];
  for (let m = 1; m <= 12; m++) {
    const prev = m === 1 ? 12 : m - 1;
    if (!set.has(m) || set.has(prev)) continue;
    let end = m;
    while (set.has(end === 12 ? 1 : end + 1) && (end === 12 ? 1 : end + 1) !== m) end = end === 12 ? 1 : end + 1;
    out.push(end === m ? MONTHS[m - 1] : `${MONTHS[m - 1]}–${MONTHS[end - 1]}`);
  }
  return out.join(', ');
}

export function priceLabel(j: Journey): string | null {
  if (j.price.amount == null) return null;
  return `From $${j.price.amount.toLocaleString('en-US')} ${j.price.basis}`;
}
