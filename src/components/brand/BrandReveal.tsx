import styles from './reveal.module.css'

// Runs before paint. First visit only, never for reduced motion.
// Marking the visit as seen here means a quick reload won't repeat it.
const SCRIPT = `try{var k='zq:seen:v1';if(!localStorage.getItem(k)&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){document.getElementById('zq-reveal').setAttribute('data-on','1');localStorage.setItem(k,'1')}}catch(e){}`

export function BrandReveal() {
  return (
    <>
      <div id="zq-reveal" className={styles.reveal} aria-hidden="true" suppressHydrationWarning>
        <div className={styles.stack}>
          <span className={styles.word}>Zeylanique</span>
          <svg className={styles.line} viewBox="0 0 240 24" width="240" height="24" focusable="false">
            <path d="M0 12 C 50 2, 90 22, 120 12 S 190 2, 240 12" pathLength="1" fill="none" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </div>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
    </>
  )
}
