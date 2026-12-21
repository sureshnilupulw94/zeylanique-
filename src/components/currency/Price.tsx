'use client'

import { convertUsd, formatMoney } from '@/lib/currency'
import { useCurrency } from './CurrencyProvider'
import styles from './currency.module.css'

/** Guide prices are USD. A converted figure is shown alongside, never instead. */
export function Price({ usd, prefix = 'From ', suffix = '' }: { usd: number | null; prefix?: string; suffix?: string }) {
  const { code, rates } = useCurrency()
  if (usd == null) return <>Price on request</>
  const converted = code === 'USD' ? null : convertUsd(usd, code, rates)
  return (
    <>
      {prefix}{formatMoney(usd, 'USD')}{suffix}
      {converted != null && (
        <span className={styles.alt}>
          {' '}(<span aria-hidden="true">≈ </span><span className={styles.sr}>approximately </span>{formatMoney(converted, code)})
        </span>
      )}
    </>
  )
}

export function CurrencyNote() {
  const { code, rates } = useCurrency()
  if (code === 'USD' || !rates.asOf) return null
  return (
    <p className={styles.note}>
      Converted amounts are indicative only, using rates dated {rates.asOf} from {rates.source}. Guide prices are in US dollars, and your proposal states the price and currency.
    </p>
  )
}
