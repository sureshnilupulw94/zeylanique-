import Image from 'next/image';
import type { Media } from '@/types';
import { ArtScene } from './ArtScene';

interface Props { media: Media; sizes?: string; priority?: boolean }

/** Uses the real photograph when `media.src` exists; otherwise bespoke fallback artwork. Never an empty box. */
export function MediaFrame({ media, sizes = '100vw', priority }: Props) {
  return (
    <div className="media" role={media.src ? undefined : 'img'} aria-label={media.src ? undefined : media.alt}>
      {media.src ? (
        <Image src={media.src} alt={media.alt} fill sizes={sizes} priority={priority}
          style={{ objectFit: 'cover', objectPosition: media.focal ?? '50% 50%' }} />
      ) : (
        <ArtScene scene={media.scene} />
      )}
    </div>
  );
}
