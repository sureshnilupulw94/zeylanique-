// sitemap.ts
import type { MetadataRoute } from 'next';
import { publishedJourneys } from '@/data/journeys';
import { site } from '@/data/site';
import { places } from '@/lib/atlas';
import { legal } from '@/data/legal';
import { extraRoutes } from '@/lib/sitemap-extra';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const staticRoutes = [
    '',
    '/journeys',
    '/contact',
    '/about',
    '/destinations',
    '/plan-your-journey',
    '/travel-style-quiz',
    '/best-time-to-visit',
    '/compare',
    '/search',
    '/experiences',
  ];
  const journeyRoutes = publishedJourneys.map((j) => `/journeys/${j.slug}`);
  const destinationRoutes = places.map((p) => `/destinations/${p.id}`);
  const legalRoutes = legal.reviewed
    ? ['/privacy', '/terms']
    : [];
  const allRoutes = [
    ...staticRoutes,
    ...journeyRoutes,
    ...destinationRoutes,
    ...legalRoutes,
    ...extraRoutes(),
  ];
  return allRoutes.map((p) => ({ url: `${base}${p}`, lastModified: new Date() }));
}
