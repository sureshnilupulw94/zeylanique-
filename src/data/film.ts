import { validateFilm, type Film } from '../lib/film'

/** null until a film exists. Needs poster, captions (WebVTT) and a transcript. */
export const film: Film | null = null

export const playableFilm = (): Film | null => (film && validateFilm(film).length === 0 ? film : null)
