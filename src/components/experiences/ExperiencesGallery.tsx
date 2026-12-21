'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Art } from '@/components/ui/Art'
import type { SceneName } from '@/lib/scenes'
import styles from './gallery.module.css'

export type GalleryItem = { id: string; title: string; summary: string; scene: SceneName }

export function ExperiencesGallery({ items }: { items: GalleryItem[] }) {
  const scroller = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  const [win, setWin] = useState({ first: 1, last: 1, start: true, end: false })

  const measure = useCallback(() => {
    const el = scroller.current
    const list = el?.firstElementChild as HTMLElement | null
    if (!el || !list) return
    const kids = Array.from(list.children) as HTMLElement[]
    const left = el.scrollLeft
    const right = left + el.clientWidth
    let first = 0
    let last = 0
    kids.forEach((k, i) => {
      const a = k.offsetLeft
      const b = a + k.offsetWidth
      if (a >= left - 8 && b <= right + 8) {
        if (!first) first = i + 1
        last = i + 1
      }
    })
    setWin({
      first: first || 1,
      last: last || 1,
      start: left <= 4,
      end: left + el.clientWidth >= el.scrollWidth - 4,
    })
  }, [])

  useEffect(() => {
    setReady(true)
    measure()
    const el = scroller.current
    let raf = 0
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure) }
    el?.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(raf)
      el?.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [measure])

  const go = (dir: 1 | -1) => {
    const el = scroller.current
    if (!el || (dir === -1 && win.start) || (dir === 1 && win.end)) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth' })
  }

  const range = win.first === win.last ? `${win.first}` : `${win.first}–${win.last}`

  return (
    <section className={styles.section} aria-labelledby="exp-h">
      <div className={styles.head}>
        <div>
          <p className={styles.eyebrow}>Experiences</p>
          <h2 id="exp-h" className={styles.h2}>Ways to spend a day</h2>
        </div>
        {ready && (
          <div className={styles.controls}>
            <p className={styles.status}>Showing {range} of {items.length}</p>
            <button type="button" className={styles.arrow} aria-label="Previous experiences" aria-disabled={win.start} onClick={() => go(-1)}>
              <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
            </button>
            <button type="button" className={styles.arrow} aria-label="Next experiences" aria-disabled={win.end} onClick={() => go(1)}>
              <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="m7.5 4 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
            </button>
          </div>
        )}
      </div>

      <div ref={scroller} className={styles.scroller} role="region" aria-label="Experiences, scrolls sideways" tabIndex={0}>
        <ul className={styles.list}>
          {items.map((x) => (
            <li key={x.id} className={styles.card}>
              <div className={styles.media}><Art scene={x.scene} ratio="3x4" sizes="(min-width: 48rem) 21rem, 78vw" /></div>
              <h3 className={styles.title}>
                <Link href={`/experiences/${x.id}`} className={styles.stretch}>{x.title}</Link>
              </h3>
              {x.summary && <p className={styles.summary}>{x.summary}</p>}
            </li>
          ))}
        </ul>
      </div>

      <p className={styles.foot}>
        <Link href="/experiences">All experiences</Link>
        <span> · Illustrative artwork</span>
      </p>
    </section>
  )
}
