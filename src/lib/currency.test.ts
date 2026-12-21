import { describe, expect, it } from 'vitest'
import { rates } from '../data/rates'
import { availableCurrencies, convertUsd, formatMoney, parseCurrency, type Rates } from './currency'

const good: Rates = { base: 'USD', asOf: '2025-01-10', source: 'A named source', quotes: { EUR: 0.9, GBP: 0.8 } }
const now = new Date('2025-01-20T00:00:00Z')

describe('currency', () => {
  it('is USD-only with the shipped (empty) rates', () => expect(availableCurrencies(rates)).toEqual(['USD']))
  it('offers conversions only for fresh, sourced rates', () => {
    expect(availableCurrencies(good, now)).toEqual(['USD', 'EUR', 'GBP'])
    expect(availableCurrencies(good, new Date('2025-04-01T00:00:00Z'))).toEqual(['USD'])
    expect(availableCurrencies({ ...good, asOf: '2025-03-01' }, now)).toEqual(['USD'])
    expect(availableCurrencies({ ...good, source: null }, now)).toEqual(['USD'])
  })
  it('rejects bad quotes and unknown currencies', () => {
    expect(availableCurrencies({ ...good, quotes: { EUR: -1 } }, now)).toEqual(['USD'])
    expect(availableCurrencies({ ...good, quotes: { XXX: 1 } }, now)).toEqual(['USD'])
  })
  it('rounds approximations and never converts without a quote', () => {
    expect(convertUsd(580, 'EUR', good)).toBe(520)
    expect(convertUsd(580, 'CHF', good)).toBeNull()
    expect(convertUsd(580, 'USD', good)).toBe(580)
  })
  it('formats and sanitises stored values', () => {
    expect(formatMoney(580, 'USD')).toBe('$580')
    expect(parseCurrency('EUR', ['USD'])).toBe('USD')
    expect(parseCurrency('EUR', ['USD', 'EUR'])).toBe('EUR')
    expect(parseCurrency({}, ['USD', 'EUR'])).toBe('USD')
  })
})
