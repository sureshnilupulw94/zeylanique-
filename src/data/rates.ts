import type { Rates } from '../lib/currency'

/**
 * Empty on purpose, so the selector stays hidden.
 * To enable: set asOf (YYYY-MM-DD), a source you can name, and quotes as
 * units per 1 USD, e.g. { EUR: 0.9 }. Rates older than 45 days are ignored automatically.
 * Refresh them on a schedule you control. This site never fetches rates.
 */
export const rates: Rates = { base: 'USD', asOf: null, source: null, quotes: {} }
