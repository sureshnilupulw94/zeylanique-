import { visibleItinerary } from '@/data/itineraries';
import { legal } from '@/data/legal';
import { interestLabel, interestOptions, journeyDetails, places } from '@/lib/atlas';
import { MONTHS } from '@/lib/designer';
import type { SearchEntry } from '@/lib/search';

const PAGES: Omit<SearchEntry, 'kind'>[] = [
  { id: 'journeys', title: 'Journeys', url: '/journeys', summary: 'Our signature journeys, each a starting point to tailor.', keywords: ['itinerary', 'tours', 'signature', 'packages'] },
  { id: 'destinations', title: 'Destinations', url: '/destinations', summary: 'Places across the island, with indicative seasons.', keywords: ['places', 'regions', 'map'] },
  { id: 'plan', title: 'Plan your journey', url: '/plan-your-journey', summary: 'Seven optional questions that become a brief for us.', keywords: ['designer', 'bespoke', 'tailor-made', 'custom', 'brief', 'enquire'] },
  { id: 'quiz', title: 'Travel style quiz', url: '/travel-style-quiz', summary: 'Six questions and a transparent points tally.', keywords: ['quiz', 'personality', 'what kind of traveller'] },
  { id: 'best-time', title: 'Best time to visit', url: '/best-time-to-visit', summary: 'Which places usually suit which month.', keywords: ['season', 'seasons', 'weather', 'month', 'when to go', 'monsoon'] },
  { id: 'compare', title: 'Compare journeys', url: '/compare', summary: 'Set two or three journeys side by side.', keywords: ['comparison', 'versus'] },
  { id: 'about', title: 'About', url: '/about', summary: 'How we approach travel and how a journey comes together.', keywords: ['philosophy', 'who we are', 'responsible'] },
  { id: 'contact', title: 'Contact', url: '/contact', summary: 'Write to us about a journey.', keywords: ['enquiry', 'enquire', 'email', 'concierge', 'get in touch'] },
  { id: 'collection', title: 'My Collection', url: '/my-collection', summary: 'Journeys and experiences you have saved on this device.', keywords: ['wishlist', 'saved', 'favourites'] },
  ...(legal.reviewed
    ? [
        { id: 'privacy', title: 'Privacy Policy', url: '/privacy', summary: 'How we handle personal information.', keywords: ['data', 'cookies', 'gdpr'] },
        { id: 'terms', title: 'Terms of Use', url: '/terms', summary: 'The terms for using this website.', keywords: ['conditions', 'legal'] },
      ]
    : []),
];

let cache: SearchEntry[] | null = null;

export function searchIndex(): SearchEntry[] {
  if (cache) return cache;
  const trim = (t: string, n = 150) => (t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t);

  const journeys: SearchEntry[] = journeyDetails.map((j) => {
    const it = visibleItinerary(j.slug);
    return {
      id: `journey:${j.slug}`,
      kind: 'journey',
      title: j.title,
      url: `/journeys/${j.slug}`,
      summary: [j.duration, j.stops.map((p) => p.name).join(', ')].filter(Boolean).join('. '),
      keywords: [
        ...j.interests.map(interestLabel),
        ...j.stops.map((p) => p.name),
        ...(it ? [...it.highlights, ...it.days.map((d) => d.title)] : []),
      ],
    };
  });

  const destinations: SearchEntry[] = places.map((p) => ({
    id: `destination:${p.id}`,
    kind: 'destination',
    title: p.name,
    url: `/destinations/${p.id}`,
    summary: trim(p.blurb),
    keywords: [...(p.region ? [p.region] : []), ...p.interests.map(interestLabel), ...p.months.map((m) => MONTHS[m - 1])],
  }));

  const themes: SearchEntry[] = interestOptions.map((i) => ({
    id: `theme:${i.id}`,
    kind: 'theme',
    title: i.label,
    url: `/destinations?interest=${encodeURIComponent(i.id)}`,
    summary: `Destinations known for ${i.label.toLowerCase()}.`,
    keywords: [],
  }));

  cache = [...journeys, ...destinations, ...themes, ...PAGES.map((p) => ({ ...p, kind: 'page' as const }))];
  return cache;
}
