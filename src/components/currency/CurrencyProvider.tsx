'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { rates } from '@/data/rates'
import { availableCurrencies, parseCurrency, type Rates } from '@/lib/currency'

const KEY = 'zq:currency:v1'
type Ctx = { code: string; available: string[]; rates: Rates; setCode: (c: string) => void }
const Context = createContext<Ctx>({ code: 'USD', available: ['USD'], rates, setCode: () => {} })
export const useCurrency = () => useContext(Context)

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [available, setAvailable] = useState<string[]>(['USD'])
  const [code, setCodeState] = useState('USD')

  // Evaluated after mount so static pages never bake in a stale decision.
  useEffect(() => {
    const av = availableCurrencies(rates, new Date())
    setAvailable(av)
    try {
      setCodeState(parseCurrency(localStorage.getItem(KEY), av))
    } catch { /* storage unavailable: stay on USD */ }
  }, [])

  const setCode = useCallback((c: string) => {
    const next = parseCurrency(c, available)
    setCodeState(next)
    try { localStorage.setItem(KEY, next) } catch { /* ignore */ }
  }, [available])

  const value = useMemo(() => ({ code, available, rates, setCode }), [code, available, setCode])
  return <Context.Provider value={value}>{children}</Context.Provider>
}
