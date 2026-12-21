import { playableFilm } from '@/data/film'
import { FilmPlayer } from './FilmPlayer'
import styles from './film.module.css'

export function BrandFilm() {
  const film = playableFilm()
  if (!film) return null
  return (
    <section id="film" className={styles.section} aria-labelledby="film-h">
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Brand film</p>
        <h2 id="film-h" className={styles.h2}>{film.title}</h2>
        <FilmPlayer film={film} />
        <noscript>
          <video controls preload="none" poster={film.poster.src} style={{ width: '100%' }}>
            {film.sources.map((s) => <source key={s.src} src={s.src} type={s.type} />)}
            <track kind="captions" src={film.captions.src} srcLang={film.captions.srclang} label={film.captions.label} default />
          </video>
        </noscript>
        <details className={styles.transcript}>
          <summary>Read the transcript</summary>
          {film.transcript.map((t, i) => <p key={i}>{t}</p>)}
        </details>
      </div>
    </section>
  )
}
