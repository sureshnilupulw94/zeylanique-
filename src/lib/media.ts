export type ArtRatio = '16x9' | '4x5' | '3x4' | '9x16';
export const art = (scene: string, ratio: ArtRatio) => `/media/${scene}-${ratio}.svg`;
