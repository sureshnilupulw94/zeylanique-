export type Interest =
  | 'culture' | 'wildlife' | 'tea' | 'coast' | 'wellness'
  | 'romance' | 'family' | 'adventure' | 'luxury' | 'culinary';

export type SceneKey = 'rock' | 'tea' | 'wildlife' | 'bridge' | 'coast' | 'wellness' | 'dusk' | 'trail';

export interface Media {
  src?: string;            // e.g. /images/journeys/living-kingdoms.jpg. Omit to use fallback artwork.
  alt: string;
  scene: SceneKey;
  focal?: string;          // CSS object-position, e.g. "50% 30%"
  credit?: string;
}

export interface Destination {
  id: string; name: string; region: string;
  lat: number; lng: number;
  interests: Interest[];
  bestMonths: number[];    // 1–12, indicative guidance only
  nights: string;
  blurb: string;
}

export interface Journey {
  id: string; slug: string; name: string;
  days: number; nights: number;
  stops: string[];         // destination ids, in order
  routeSummary: string;
  intro: string;
  interests: Interest[];
  highlights: string[];
  price: { amount: number | null; currency: 'USD'; basis: string; verified: boolean };
  itinerary: { day: number; title: string; text: string }[]; // empty until supplied
  media: Media;
  published: boolean;
}

export interface Experience { id: Interest; title: string; blurb: string; media: Media }
