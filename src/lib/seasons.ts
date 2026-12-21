/** Reads ?month= safely. Anything but a whole number 1–12 is ignored. */
export function parseMonth(v: string | string[] | undefined): number | null {
  const raw = Array.isArray(v) ? v[0] : v;
  if (!raw || !/^\d{1,2}$/.test(raw)) return null;
  const m = Number(raw);
  return m >= 1 && m <= 12 ? m : null;
}

/** How many of the given places are usually good in each month. Index 0 is January. */
export function countByMonth(items: readonly { months: number[] }[]): number[] {
  return Array.from({ length: 12 }, (_, i) => items.filter((p) => p.months.includes(i + 1)).length);
}

export function splitBySeason<T extends { seasonal: boolean | null }>(rows: readonly T[]) {
  return {
    inSeason: rows.filter((r) => r.seasonal === true),
    outOfSeason: rows.filter((r) => r.seasonal === false),
    unrecorded: rows.filter((r) => r.seasonal === null),
  };
}
