import { Hero } from '@/components/home/Hero';
import { JourneyFinder } from '@/components/home/JourneyFinder';
import { Philosophy } from '@/components/home/Philosophy';
import { Why } from '@/components/home/Why';
import { ExperiencesSection } from '@/components/experiences/ExperiencesSection';
import { SignatureJourneys } from '@/components/home/SignatureJourneys';
import { IslandAtlas } from '@/components/maps/IslandAtlas';
import { Concierge } from '@/components/home/Concierge';
import { SeasonalGuide } from '@/components/home/SeasonalGuide';
import { StaysSection } from '@/components/stays/StaysSection';
import { BrandFilm } from '@/components/film/BrandFilm';
import { GuestStories } from '@/components/stories/GuestStories';
import { JournalSection } from '@/components/journal/JournalSection';
import { publishedJourneys } from '@/data/journeys';

export default function Home() {
  return (
    <>
      <Hero />
      <JourneyFinder />
      <Philosophy />
      <Why />
      <ExperiencesSection />
      <SignatureJourneys journeys={publishedJourneys} />
      <BrandFilm />
      <IslandAtlas />
      <SeasonalGuide />
      <StaysSection />
      <GuestStories />
      <JournalSection />
      <Concierge />
    </>
  );
}
