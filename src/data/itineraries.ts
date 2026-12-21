import { itineraryVisible, type Itinerary } from '../lib/itinerary';

// MOCK CONTENT. Highlights are taken from the existing site. Everything else is an illustrative outline
// written for layout and review. Edit freely, then set `reviewed: true` once the team has checked it.
// Rules: no hotel names, prices, distances or travel times, and no promised sightings or weather.

export const itineraries: Itinerary[] = [
  {
    journey: 'the-living-kingdoms',
    nights: 5,
    reviewed: false,
    highlights: [
      'Sigiriya at sunrise, before the crowds',
      'Clay-pot lunch with a local family',
      'Polonnaruwa and the elephant gathering',
      'Evening drums at the Temple of the Tooth',
    ],
    days: [
      { day: 1, title: 'Arrival and a gentle start', place: null, overnight: 'Sigiriya', moments: [],
        text: 'We take you from your arrival towards the ancient heartland. The first evening is deliberately unplanned, so you can rest and settle in.' },
      { day: 2, title: 'Sigiriya at sunrise', place: 'Sigiriya', overnight: 'Sigiriya',
        moments: ['Sigiriya at sunrise, before the crowds'],
        text: 'An early start puts you on the rock in the first cool light, ahead of the day’s visitors. The rest of the day is left open for rest.' },
      { day: 3, title: 'Polonnaruwa and a local table', place: 'Polonnaruwa', overnight: 'Sigiriya',
        moments: ['Polonnaruwa and the elephant gathering', 'Clay-pot lunch with a local family'],
        text: 'Explore the ruined royal city with a guide who can tell you what you are looking at, then share a lunch cooked in clay pots by a local family. At certain times of year elephants gather in this region. Whether that happens depends on the season, so it is never promised.' },
      { day: 4, title: 'Into the hills to Kandy', place: 'Kandy', overnight: 'Kandy', moments: [],
        text: 'Leave the ancient cities for Kandy, the hill capital of the last Sinhalese kingdom. The afternoon is yours to wander by the lake or simply rest.' },
      { day: 5, title: 'Drums at the Temple of the Tooth', place: 'Kandy', overnight: 'Kandy',
        moments: ['Evening drums at the Temple of the Tooth'],
        text: 'A quiet day in Kandy, then an evening at the Temple of the Tooth, where drums accompany the daily offerings. It is a living place of worship, so we share guidance on dress and conduct beforehand. Ceremony timings are confirmed in your proposal.' },
      { day: 6, title: 'Departure', place: null, overnight: null, moments: [],
        text: 'A last unhurried morning before we take you onward for your departure.' },
    ],
  },
  {
    journey: 'highland-terroir',
    nights: 7,
    reviewed: false,
    highlights: [
      'Scenic train from Kandy into tea country',
      'World’s End on Horton Plains',
      'Private-estate tea tasting',
      'Nine Arch Bridge and Little Adam’s Peak',
    ],
    days: [
      { day: 1, title: 'Arrival and Kandy', place: 'Kandy', overnight: 'Kandy', moments: [],
        text: 'We take you from your arrival to Kandy. The evening is left open.' },
      { day: 2, title: 'A day in Kandy', place: 'Kandy', overnight: 'Kandy', moments: [],
        text: 'The day is yours: the lake, the old streets, or a veranda and a book. We are on hand if you would like suggestions.' },
      { day: 3, title: 'The train into tea country', place: 'Nuwara Eliya', overnight: 'Nuwara Eliya',
        moments: ['Scenic train from Kandy into tea country'],
        text: 'Today the journey is the point. The scenic railway climbs from Kandy into tea country, with the landscape turning greener and cooler as you rise. Seats and train times depend on the railway and are confirmed in your proposal.' },
      { day: 4, title: 'A private estate', place: 'Nuwara Eliya', overnight: 'Nuwara Eliya',
        moments: ['Private-estate tea tasting'],
        text: 'Visit a working estate privately and follow the leaf from bush to cup, finishing with a tasting led by someone who knows the estate well.' },
      { day: 5, title: 'World’s End', place: 'Horton Plains', overnight: 'Ella',
        moments: ['World’s End on Horton Plains'],
        text: 'We start early for a walk across the high plateau to the edge at World’s End. The views depend on the cloud, which is why we go early and why they are never promised. Later you continue towards Ella.' },
      { day: 6, title: 'Nine Arch Bridge', place: 'Ella', overnight: 'Ella',
        moments: ['Nine Arch Bridge and Little Adam’s Peak'],
        text: 'Visit the Nine Arch Bridge, a stone railway viaduct set among green hills, at a time that avoids the busiest moments where we can.' },
      { day: 7, title: 'Little Adam’s Peak', place: 'Ella', overnight: 'Ella',
        moments: ['Nine Arch Bridge and Little Adam’s Peak'],
        text: 'A gentle walk up Little Adam’s Peak for the view over the hills, with the rest of the day left to rest.' },
      { day: 8, title: 'Departure', place: null, overnight: null, moments: [],
        text: 'A final slow morning before we take you onward for your departure.' },
    ],
  },
  {
    journey: 'the-grand-island',
    nights: 10,
    reviewed: false,
    highlights: [
      'Ancient cities and the sacred heritage of Kandy',
      'Hill-country train and Horton Plains',
      'Leopard safari in Yala',
      'Galle Fort with a historian',
    ],
    days: [
      { day: 1, title: 'Arrival', place: null, overnight: 'Sigiriya', moments: [],
        text: 'We take you from your arrival towards the ancient heartland, with the evening left free.' },
      { day: 2, title: 'The ancient cities', place: 'Sigiriya', overnight: 'Sigiriya',
        moments: ['Ancient cities and the sacred heritage of Kandy'],
        text: 'Explore the island’s ancient cities with a guide, at a pace that leaves room for stories instead of a checklist.' },
      { day: 3, title: 'On to Kandy', place: 'Kandy', overnight: 'Kandy', moments: [],
        text: 'Continue into the hills to Kandy, with time to settle in and look around.' },
      { day: 4, title: 'Sacred Kandy', place: 'Kandy', overnight: 'Kandy',
        moments: ['Ancient cities and the sacred heritage of Kandy'],
        text: 'Spend a day with Kandy’s sacred heritage, including its great temple, a living place of worship. We share guidance on dress and conduct beforehand.' },
      { day: 5, title: 'The hill-country train', place: 'Nuwara Eliya', overnight: 'Nuwara Eliya',
        moments: ['Hill-country train and Horton Plains'],
        text: 'Take the scenic railway up into tea country. Seats and train times depend on the railway and are confirmed in your proposal.' },
      { day: 6, title: 'Horton Plains', place: 'Horton Plains', overnight: 'Nuwara Eliya',
        moments: ['Hill-country train and Horton Plains'],
        text: 'An early walk across the high plateau. Views depend on the cloud and are never promised.' },
      { day: 7, title: 'Towards the south', place: 'Yala', overnight: 'Yala', moments: [],
        text: 'Turn south, leaving the hills behind, and settle near the national park for the evening.' },
      { day: 8, title: 'Safari in Yala', place: 'Yala', overnight: 'Yala',
        moments: ['Leopard safari in Yala'],
        text: 'Leopards are elusive and sightings are not promised. We choose guides who keep a respectful distance from animals and follow the park’s rules.' },
      { day: 9, title: 'To the coast', place: 'Galle', overnight: 'Galle', moments: [],
        text: 'Continue to the southern coast, with the afternoon free for the sea or for rest.' },
      { day: 10, title: 'Galle Fort with a historian', place: 'Galle', overnight: 'Galle',
        moments: ['Galle Fort with a historian'],
        text: 'Walk the ramparts and streets of Galle Fort with a historian who can read the layers of its past.' },
      { day: 11, title: 'Departure', place: null, overnight: null, moments: [],
        text: 'A last unhurried morning before we take you onward for your departure.' },
    ],
  },
];

export const itineraryFor = (slug: string): Itinerary | null => itineraries.find((i) => i.journey === slug) ?? null;

/** The itinerary only if it is allowed to be shown: reviewed, or in development, or explicitly opted in. */
export function visibleItinerary(slug: string): Itinerary | null {
  const it = itineraryFor(slug);
  if (!it) return null;
  const show = itineraryVisible(it, {
    production: process.env.NODE_ENV === 'production',
    showDrafts: process.env.NEXT_PUBLIC_SHOW_DRAFT_ITINERARIES === 'true',
  });
  return show ? it : null;
}
