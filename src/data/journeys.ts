import type { Journey } from '@/types';
import { destinationById } from './destinations';

// Source: existing website screenshot. ALL fields must be confirmed by the business before launch.
// Living Kingdoms price is null on purpose: screenshot shows $580, the brief says $880.
const basis = 'per person, sharing';

export const journeys: Journey[] = [
  {
    id: 'living-kingdoms', slug: 'the-living-kingdoms', name: 'The Living Kingdoms',
    days: 6, nights: 5, stops: ['sigiriya', 'polonnaruwa', 'kandy'],
    routeSummary: 'Airport · Sigiriya · Kandy',
    intro: "A journey into Sri Lanka's first great civilisation, and the craftspeople who still carry it.",
    interests: ['culture'],
    highlights: ['Sigiriya at sunrise, before the crowds', 'A clay-pot lunch with a local family', 'Polonnaruwa and the elephant gathering', 'Evening drums at the Temple of the Tooth'],
    price: { amount: null, currency: 'USD', basis, verified: false },
    itinerary: [],
    media: { alt: 'Sigiriya rock rising through morning mist', scene: 'rock', focal: '50% 40%' },
    published: true,
  },
  {
    id: 'highland-terroir', slug: 'highland-terroir', name: 'Highland Terroir',
    days: 8, nights: 7, stops: ['kandy', 'nuwara-eliya', 'ella'],
    routeSummary: 'Airport · Kandy · Nuwara Eliya · Ella',
    intro: "From Kandy's royal hills up into cloud forest, following the story of Ceylon tea from leaf to cup.",
    interests: ['tea', 'adventure'],
    highlights: ['The scenic train from Kandy into tea country', "World's End on Horton Plains at first light", 'A private-estate tea tasting', 'Nine Arch Bridge and Little Adam’s Peak'],
    price: { amount: 1210, currency: 'USD', basis, verified: false },
    itinerary: [],
    media: { alt: 'Mist over terraced tea plantations', scene: 'tea' },
    published: true,
  },
  {
    id: 'grand-island', slug: 'the-grand-island', name: 'The Grand Island',
    days: 11, nights: 10, stops: ['sigiriya', 'polonnaruwa', 'kandy', 'nuwara-eliya', 'ella', 'yala', 'galle'],
    routeSummary: 'Airport · Sigiriya · Kandy · Nuwara Eliya · Ella · Yala · Galle',
    intro: 'Kingdoms, tea country, leopard forest and a sea fort, in one unhurried story.',
    interests: ['culture', 'tea', 'wildlife', 'coast', 'adventure'],
    highlights: ['Ancient cities and the sacred heritage of Kandy', 'The hill-country train and Horton Plains', 'A leopard safari in Yala', 'Galle Fort with a historian'],
    price: { amount: 1760, currency: 'USD', basis, verified: false },
    itinerary: [],
    media: { alt: 'Leopard resting in golden grass', scene: 'wildlife' },
    published: true,
  },
];

export const publishedJourneys = journeys.filter((j) => j.published);
export const journeyBySlug = (slug: string) => publishedJourneys.find((j) => j.slug === slug);
export const journeyStops = (j: Journey) => j.stops.map(destinationById).filter(Boolean) as NonNullable<ReturnType<typeof destinationById>>[];
