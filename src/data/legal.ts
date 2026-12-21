const clean = (v: string | undefined) => {
  const t = v?.trim();
  return t ? t : null;
};

export const legal = {
  entityName: clean(process.env.NEXT_PUBLIC_LEGAL_ENTITY),
  registeredAddress: clean(process.env.NEXT_PUBLIC_LEGAL_ADDRESS),
  privacyEmail:
    clean(process.env.NEXT_PUBLIC_PRIVACY_EMAIL) ?? clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  governingLaw: clean(process.env.NEXT_PUBLIC_GOVERNING_LAW),
  updated: clean(process.env.NEXT_PUBLIC_LEGAL_UPDATED),
  reviewed: process.env.NEXT_PUBLIC_LEGAL_REVIEWED === 'true',
} as const;

/** "2025-03-01" → "1 March 2025". Returns null for anything that isn't a real date. */
export function formatUpdated(iso: string | null): string | null {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== iso) return null;
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
