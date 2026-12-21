import Link from 'next/link'
import { VIEW, outlinePath, project, type MapPoint } from '@/lib/mapgeo'
import styles from './schematic.module.css'

type Props = { points: MapPoint[]; connect?: boolean; label: string }

export function SchematicMap({ points, connect = false, label }: Props) {
  if (points.length === 0) return null
  const pts = points.map((p) => ({ ...p, ...project(p.lat, p.lng) }))
  const route = connect && pts.length > 1 ? pts.map((p) => `${p.x},${p.y}`).join(' ') : null
  const showLabels = pts.length <= 6
  const Tag = connect ? 'ol' : 'ul'

  return (
    <div className={styles.wrap}>
      <figure className={styles.figure}>
        <svg
          className={styles.svg} viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} role="img"
          aria-label={`Schematic map of Sri Lanka. ${label}: ${pts.map((p) => p.name).join(', ')}.`}
        >
          <path d={outlinePath()} className={styles.land} />
          {route && <polyline points={route} className={styles.route} />}
          {pts.map((p, i) => {
            const flip = p.x > VIEW.w * 0.6
            return (
              <g key={p.id}>
                {connect ? (
                  <>
                    <circle cx={p.x} cy={p.y} r={10} className={styles.dot} />
                    <text x={p.x} y={p.y} className={styles.num}>{i + 1}</text>
                  </>
                ) : (
                  <circle cx={p.x} cy={p.y} r={p.focus ? 7 : 4} className={p.focus ? styles.dotFocus : styles.dot} />
                )}
                {(p.focus || showLabels) && (
                  <text x={p.x + (flip ? -14 : 14)} y={p.y + 5} textAnchor={flip ? 'end' : 'start'} className={styles.label}>{p.name}</text>
                )}
              </g>
            )
          })}
        </svg>
        <figcaption className={styles.cap}>
          Schematic map, not to scale and not for navigation. Positions are approximate
          {connect ? '. The line joins the stops in order and does not follow roads or show travel times.' : '.'}
        </figcaption>
      </figure>

      <div>
        <p className={styles.listTitle}>{label}</p>
        <Tag className={styles.list}>
          {pts.map((p) => (
            <li key={p.id}>
              {p.href ? <Link href={p.href} className={styles.item}>{p.name}</Link> : <span className={styles.item}>{p.name}</span>}
            </li>
          ))}
        </Tag>
      </div>
    </div>
  )
}
