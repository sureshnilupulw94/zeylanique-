'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react'
import { buildNav } from '@/lib/nav'
import styles from './meganav.module.css'

export function MegaNav() {
  const model = useMemo(buildNav, [])
  const [open, setOpen] = useState<string | null>(null)
  const root = useRef<HTMLElement>(null)
  const pathname = usePathname()

  useEffect(() => setOpen(null), [pathname])

  useEffect(() => {
    if (!open) return
    const down = (ev: PointerEvent) => {
      if (root.current && !root.current.contains(ev.target as Node)) setOpen(null)
    }
    document.addEventListener('pointerdown', down)
    return () => document.removeEventListener('pointerdown', down)
  }, [open])

  const onKeyDown = (ev: KeyboardEvent) => {
    if (ev.key === 'Escape' && open) {
      setOpen(null)
      root.current?.querySelector<HTMLElement>(`[data-trigger="${open}"]`)?.focus()
    }
  }
  const onBlur = (ev: FocusEvent) => {
    const next = ev.relatedTarget as Node | null
    if (next && !root.current?.contains(next)) setOpen(null)
  }

  return (
    <nav ref={root} className={styles.nav} aria-label="Primary" onKeyDown={onKeyDown} onBlur={onBlur}>
      <ul className={styles.bar}>
        {model.groups.map((g) => {
          const isOpen = open === g.id
          return (
            <li key={g.id}>
              <button
                type="button" className={styles.trigger} data-trigger={g.id}
                aria-expanded={isOpen} aria-controls={`mega-${g.id}`}
                onClick={() => setOpen(isOpen ? null : g.id)}
              >
                {g.label}
                <svg className={styles.chev} viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="m2 4.5 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.3" /></svg>
              </button>
              <div id={`mega-${g.id}`} className={styles.panel} hidden={!isOpen}>
                <div className={styles.inner}>
                  <div>
                    <p className={styles.panelTitle}>{g.label}</p>
                    <Link href={g.overview.href} className={styles.overview}>{g.overview.label}</Link>
                  </div>
                  <div className={styles.cols}>
                    {g.columns.map((c, i) => (
                      <div key={c.title ?? i}>
                        {c.title && <p className={styles.colTitle}>{c.title}</p>}
                        <ul className={styles.links}>
                          {c.links.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          )
        })}
        {model.links.map((l) => (
          <li key={l.href}><Link href={l.href} className={styles.trigger}>{l.label}</Link></li>
        ))}
      </ul>
    </nav>
  )
}
