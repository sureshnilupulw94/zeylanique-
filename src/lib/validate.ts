const PLACEHOLDER =
  /lorem ipsum|\btbc\b|\btbd\b|\btodo\b|example\.(com|org|net)|your (name|text|quote) here|john doe|jane doe|\[[^\]]*\]/i

export const hasPlaceholder = (...parts: string[]) => PLACEHOLDER.test(parts.join('\n'))

export function isIsoDate(v: unknown): v is string {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false
  const d = new Date(`${v}T00:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v
}

export const isKebab = (v: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v)
export const isSafeSrc = (v: string) => /^(\/(?!\/)|https:\/\/)/.test(v)

export function formatIsoDate(iso: string): string {
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`))
}
