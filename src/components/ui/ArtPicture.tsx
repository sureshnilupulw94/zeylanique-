/* eslint-disable @next/next/no-img-element -- SVG artwork served as static files */
import { art } from '@/lib/media';
import { SCENE_ALT, type SceneName } from '@/lib/scenes';
import s from './art.module.css';

export function ArtPicture({
  scene, variant = 'hero', decorative = false, priority = false, caption = true,
}: {
  scene: SceneName;
  variant?: 'hero' | 'thumb';
  decorative?: boolean;
  priority?: boolean;
  caption?: boolean;
}) {
  const alt = decorative ? '' : SCENE_ALT[scene];
  const loading = priority ? 'eager' : 'lazy';
  if (variant === 'thumb') {
    return (
      <span className={`${s.frame} ${s.thumb}`}>
        <img src={art(scene, '3x4')} alt={alt} width={1125} height={1500} loading={loading} decoding="async" />
      </span>
    );
  }
  return (
    <figure className={s.figure}>
      <div className={`${s.frame} ${s.hero}`}>
        <picture>
          <source media="(min-width: 800px)" srcSet={art(scene, '16x9')} />
          <img src={art(scene, '4x5')} alt={alt} width={1200} height={1500} loading={loading} decoding="async" />
        </picture>
      </div>
      {caption && <figcaption className={s.caption}>Illustrative artwork</figcaption>}
    </figure>
  );
}
