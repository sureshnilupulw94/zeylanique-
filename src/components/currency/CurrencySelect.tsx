'use client'

import { useId } from 'react'
import { CURRENCY_META } from '@/lib/currency'
import { useCurrency } from './CurrencyProvider'
import styles from './currency.module.css'

export function CurrencySelect() {
  const { code, available, setCode } = useCurrency()
  const id = useId()
  if (available.length < 2) return null // no verified rates: USD only, no selector
  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>Currency</label>
      <select id={id} className={styles.select} value={code} onChange={(ev) => setCode(ev.target.value)}>
        {available.map((c) => (
          <option key={c} value={c}>{c === 'USD' ? 'USD · US dollar' : `${c} · ${CURRENCY_META[c]?.name ?? c}`}</option>
        ))}
      </select>
    </div>
  )
}
