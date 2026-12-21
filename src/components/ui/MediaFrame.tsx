import Image from 'next/image';
import type { Media } from '@/types';
import { scenePhoto } from '@/lib/media';

interface Props { media: Media; sizes?: string; priority?: boolean }

export function MediaFrame({ media, sizes = '100vw', priority }: Props) {
  const src = media.src ?? scenePhoto(media.scene);

  return (
    <div className="media">
      <Image src={src} alt={media.alt} fill sizes={sizes} priority={priority}
        style={{ objectFit: 'cover', objectPosition: media.focal ?? '50% 50%' }} />
    </div>
  );
}
