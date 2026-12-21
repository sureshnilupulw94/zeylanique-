import { art } from '@/lib/media'
import { SCENE_ALT, type SceneName } from '@/lib/scenes'
import styles from './art.module.css'

export type Ratio = '16x9' | '4x5' | '3x4' | '9x16'
const SIZE: Record<Ratio, [number, number]> = {
  '16x9': [1600, 900], '4x5': [1200, 1500], '3x4': [1125, 1500], '9x16': [900, 1600],
}

type Props = { scene: SceneName; ratio: Ratio; alt?: string; sizes?: string; priority?: boolean }

export function Art({ scene, ratio, alt, sizes, priority = false }: Props) {
  const [w, h] = SIZE[ratio]
  return (
    // Plain <img>: next/image blocks SVG by default.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className={styles.img}
      src={art(scene, ratio)}
      alt={alt ?? SCENE_ALT[scene]}
      width={w}
      height={h}
      sizes={sizes}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}
