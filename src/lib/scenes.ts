export const SCENES = ['citadel', 'highlands', 'shoreline', 'forest', 'arches', 'fort', 'temple', 'night'] as const;
export type SceneName = (typeof SCENES)[number];

// Alt text describes the illustration and never names a real place, so nothing implies a photograph.
export const SCENE_ALT: Record<SceneName, string> = {
  citadel: 'Illustration of a great rock rising above forest at dusk',
  highlands: 'Illustration of misty, terraced hills in soft light',
  shoreline: 'Illustration of a low sun over open sea',
  forest: 'Illustration of tall trunks and canopy with shafts of light',
  arches: 'Illustration of a stone viaduct among misty hills',
  fort: 'Illustration of sea ramparts and a tower at sunset',
  temple: 'Illustration of a lotus and rows of lamps at night',
  night: 'Illustration of a night sky with a fine gold line joining the stars',
};
