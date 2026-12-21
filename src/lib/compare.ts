export const MAX_COMPARE = 3;

const flat = (v: string | string[] | undefined) =>
  (Array.isArray(v) ? v : [v]).flatMap((x) => (x ?? '').split(',')).map((x) => x.trim()).filter(Boolean);

/** Valid, de-duplicated ids, capped at MAX_COMPARE. `dropped` counts the extras so the page can say so. */
export function parseCompare(v: string | string[] | undefined, valid: readonly string[]) {
  const all = [...new Set(flat(v).filter((id) => valid.includes(id)))];
  return { ids: all.slice(0, MAX_COMPARE), dropped: Math.max(0, all.length - MAX_COMPARE) };
}

/** Months in which every place with a recorded season is usually good. Places without a record are ignored. */
export function commonMonths(lists: readonly (readonly number[])[]) {
  const recorded = lists.filter((l) => l.length > 0);
  if (recorded.length === 0) return { months: [] as number[], recorded: 0, total: lists.length };
  const months = Array.from({ length: 12 }, (_, i) => i + 1).filter((m) => recorded.every((l) => l.includes(m)));
  return { months, recorded: recorded.length, total: lists.length };
}

/** Items present in every list. Needs at least two lists. */
export function sharedItems(lists: readonly (readonly string[])[]): string[] {
  if (lists.length < 2) return [];
  const [first, ...rest] = lists;
  return [...new Set(first)].filter((x) => rest.every((l) => l.includes(x)));
}
