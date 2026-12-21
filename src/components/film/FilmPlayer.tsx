'use client'

import { useEffect, useRef, useState } from 'react'
import { durationLabel, type Film } from '@/lib/film'
import styles from './film.module.css'

export function FilmPlayer({ film }: { film: Film }) {
  const [on, setOn] = useState(false)
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => { if (on) ref.current?.focus() }, [on])
  const dur = durationLabel(film.durationSeconds)

  return (
    <div className={styles.frame}>
      {on ? (
        <video ref={ref} className={styles.video} controls autoPlay playsInline preload="metadata" poster={film.poster.src} tabIndex={-1} aria-label={film.title}>
          {film.sources.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
          <track kind="captions" src={film.captions.src} srcLang={film.captions.srclang} label={film.captions.label} default />
        </video>
      ) : (
        <button type="button" className={styles.play} onClick={() => setOn(true)} aria-label={`Play the film: ${film.title}${dur ? `, ${dur}` : ''}`}>
          <picture>
            {film.poster.mobileSrc && <source media="(max-width: 700px)" srcSet={film.poster.mobileSrc} />}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={film.poster.src} alt={film.poster.alt} loading="lazy" decoding="async" />
          </picture>
          <span className={styles.glyph} aria-hidden="true">
            <svg viewBox="0 0 24 24" width="28" height="28"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
          </span>
          <span className={styles.label}>Play the film{dur ? ` · ${dur}` : ''}</span>
        </button>
      )}
    </div>
  )
}
