import s from './search.module.css';

export function SearchBox({ id = 'site-search', defaultValue = '' }: { id?: string; defaultValue?: string }) {
  return (
    <form role="search" action="/search" method="get" className={s.form}>
      <label htmlFor={id} className={s.srOnly}>Search the site</label>
      <input id={id} type="search" name="q" defaultValue={defaultValue} maxLength={80} placeholder="Search places, journeys, themes" autoComplete="off" className={s.input} />
      <button type="submit" className={s.button}>Search</button>
    </form>
  );
}
