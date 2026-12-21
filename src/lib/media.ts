import type { SceneKey } from '@/types';

export type ArtRatio = '16x9' | '4x5' | '3x4' | '9x16';

const mediaPhotos: Record<SceneKey, string> = {
  rock: '/images/sri-lanka/sigiriya.png',
  tea: '/images/sri-lanka/tea-country.png',
  wildlife: '/images/sri-lanka/wildlife.png',
  bridge: '/images/sri-lanka/nine-arch-bridge.png',
  coast: '/images/sri-lanka/south-coast.png',
  wellness: '/images/sri-lanka/ayurveda.png',
  dusk: '/images/sri-lanka/private-dining.png',
  trail: '/images/sri-lanka/ella-trail.png',
};

export const scenePhoto = (scene: SceneKey) => mediaPhotos[scene];
export const art = (scene: string, ratio: ArtRatio) => `/media/${scene}-${ratio}.svg`;

