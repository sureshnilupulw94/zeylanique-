import { isIsoDate } from './validate'

export type Rates = {
  base: 'USD'
  asOf: string | null // YYYY-MM-DD, the date of the rates
  source: string | null // where you got them, shown to visitors
  quotes: Record<string, number> // units of currency per 1 USD
}

/** Allowlist, with the rounding step for displayed approximations. */
export const CURRENCY_META: Record<string, { name: string; step: number }> = {
  GBP: { name: 'Pound sterling', step: 10 },
  EUR: { name: 'Euro', step: 10 },
  AUD: { name: 'Australian dollar', step: 10 },
  CAD: { name: 'Canadian dollar', step: 10 },
  CHF: { name: 'Swiss franc', step: 10 },
  SGD: { name: 'Singapore dollar', step: 10 },
  AED: { name: 'UAE dirham', step: 50 },
  INR: { name: 'Indian rupee', step: 1000 },
  JPY: { name: 'Japanese yen', step: 1000 },
}

/** My choice: rates older than this are ignored automatically. */
export const RATES_MAX_AGE_DAYS = 45

export function validateRates(r: Rates, now = new Date()): string[] {
  const p: string[] = []
  if (!isIsoDate(r.asOf)) p.push('asOf must be a real YYYY-MM-DD date')
  else {
    const age = (now.getTime() - new Date(`${r.asOf}T00:00:00Z`).getTime()) / 86_400_000
    if (age < -1) p.push('asOf is in the future')
    if (age > RATES_MAX_AGE_DAYS) p.push(`rates are older than ${RATES_MAX_AGE_DAYS} days`)
  }
  if (!r.source?.trim()) p.push('source is required')
  const codes = Object.keys(r.quotes)
  if (codes.length === 0) p.push('no quotes')
  for (const c of codes) {
    if (!(c in CURRENCY_META)) p.push(`${c} is not an allowed currency`)
    const v = r.quotes[c]
    if (!Number.isFinite(v) || v <= 0) p.push(`${c} must be a positive number`)
  }
  return p
}

export function availableCurrencies(r: Rates, now = new Date()): string[] {
  return validateRates(r, now).length === 0 ? ['USD', ...Object.keys(r.quotes)] : ['USD']
}

export function convertUsd(amount: number, code: string, r: Rates): number | null {
  if (code === 'USD') return amount
  const q = r.quotes[code]
  const meta = CURRENCY_META[code]
  if (!meta || !Number.isFinite(q) || q <= 0) return null
  return Math.round((amount * q) / meta.step) * meta.step
}

export function formatMoney(amount: number, code: string): string {
  return new Intl.NumberFormat(code === 'USD' ? 'en-US' : 'en-GB', {
    style: 'currency', currency: code, maximumFractionDigits: 0,
  }).format(amount)
}

export const parseCurrency = (v: unknown, available: string[]): string =>
  typeof v === 'string' && available.includes(v) ? v : 'USD'
