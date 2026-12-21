import type { Metadata } from 'next';
import Link from 'next/link';
import { JourneyDesigner } from '@/components/designer/JourneyDesigner';
import { interestOptions, placeById, places } from '@/lib/atlas';

export const metadata: Metadata = {
  title: 'Plan Your Journey',
  description: 'Seven short, optional questions to shape the brief for a private, tailor-made journey in Sri Lanka.',
  alternates: { canonical: '/plan-your-journey' },
};

type SP = Record<string, string | string[] | undefined>;
const csv = (v: SP[string]) =>
  (Array.isArray(v) ? v : [v]).flatMap((x) => (x ?? '').split(',')).map((x) => x.trim()).filter(Boolean);

export default function PlanYourJourneyPage({ searchParams }: { searchParams: SP }) {
  const validInterests = interestOptions.map((i) => i.id);
  // ASSUMPTION: the journey finder passes month as a number 1–12. Anything else is ignored.
  const m = Number(csv(searchParams.month)[0]);
  const seed = {
    interests: csv(searchParams.interest).filter((i) => validInterests.includes(i)),
    month: Number.isInteger(m) && m >= 1 && m <= 12 ? m : null,
    places: csv(searchParams.place).filter((id) => placeById(id)),
  };

  return (
    <div style={{ maxWidth: 760, marginInline: 'auto', padding: 'clamp(7rem, 14vw, 10rem) clamp(1.25rem, 5vw, 2rem) clamp(4rem, 9vw, 7rem)' }}>
      <p style={{ font: '600 0.75rem/1 var(--font-body, Manrope, sans-serif)', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--bronze, #7a5a33)', margin: '0 0 1.25rem' }}>
        Plan your journey
      </p>
      <h1 style={{ font: '500 clamp(2.4rem, 5.5vw, 3.75rem)/1.08 var(--font-display, "Cormorant Garamond", serif)', margin: '0 0 1.25rem' }}>
        Tell us how you’d like to travel
      </h1>
      <p style={{ maxWidth: '56ch', lineHeight: 1.7, margin: '0 0 clamp(2rem, 5vw, 3rem)' }}>
        Seven short questions, every one optional. Your answers become a brief that you can review and send to us.
        Nothing is sent from this page, and nothing is booked or reserved.
      </p>
      <noscript>
        <p>
          The designer needs JavaScript. You can still <Link href="/contact?intent=design">write to us directly</Link>.
        </p>
      </noscript>
      <JourneyDesigner places={places} interests={interestOptions} seed={seed} />
    </div>
  );
}
