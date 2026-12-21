import type { Metadata } from 'next';
import Link from 'next/link';
import { legal } from '@/data/legal';
import { ContactLine, LegalPage, type LegalSection } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'The terms for using the Zeylanique website and how enquiries, proposals and bookings work.',
  alternates: { canonical: '/terms' },
  robots: legal.reviewed ? undefined : { index: false, follow: false },
};

const who = legal.entityName ?? 'Zeylanique';

const sections: LegalSection[] = [
  {
    id: 'about',
    heading: 'About these terms',
    body: (
      <>
        <p>
          These terms cover your use of this website, operated by {who}. By using it you agree to them. If you
          don’t, please don’t use the site. How we handle personal information is explained in our{' '}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
        <p>These terms are not a booking contract. Journeys are booked separately, as described below.</p>
      </>
    ),
  },
  {
    id: 'enquiries-bookings',
    heading: 'Enquiries, proposals and bookings',
    body: (
      <>
        <p>
          Sending an enquiry, saving a journey to My Collection or using the journey finder does not create a
          booking and does not reserve anything. We will reply with a written proposal where we can help.
        </p>
        <p>
          A journey is booked only when we have confirmed it in writing and you have accepted the booking
          conditions that accompany your proposal. Payment, changes and cancellation are governed by those
          conditions, not by this page.
        </p>
      </>
    ),
  },
  {
    id: 'prices-availability',
    heading: 'Prices and availability',
    body: (
      <p>
        Any price shown on this site is a guide to the scale of a journey, not an offer. Real costs depend on
        dates, group size, accommodation and your choices, and are confirmed only in your written proposal.
        Availability is never implied by the site and is confirmed when we reply.
      </p>
    ),
  },
  {
    id: 'nature-seasons',
    heading: 'Nature, wildlife and seasons',
    body: (
      <>
        <p>
          Seasonal notes, “best months” and suggested stays are general guidance and vary from year to year.
          Weather, road and rail conditions and wildlife behaviour can’t be promised, so no sighting or
          condition is guaranteed.
        </p>
        <p>
          We plan wildlife and cultural encounters with respect for animals, habitats and communities, and we
          ask travellers to follow the guidance of their guides.
        </p>
      </>
    ),
  },
  {
    id: 'travel-responsibility',
    heading: 'Travel requirements',
    body: (
      <p>
        Entry rules, visas, health advice and travel insurance are the traveller’s responsibility. Please
        check current guidance from official sources before you travel. Information on this site is for
        inspiration and planning and isn’t a substitute for it.
      </p>
    ),
  },
  {
    id: 'content',
    heading: 'Our content',
    body: (
      <p>
        The text, illustrations, design and other material on this site belong to us or are used with
        permission. You may view and share links to the site for personal, non-commercial purposes. Please
        don’t copy, republish or sell the content without our written consent.
      </p>
    ),
  },
  {
    id: 'acceptable-use',
    heading: 'Using the site fairly',
    body: (
      <>
        <p>Please don’t:</p>
        <ul>
          <li>submit false, misleading or someone else’s details in our forms;</li>
          <li>attempt to disrupt, probe or gain unauthorised access to the site or its systems;</li>
          <li>use automated tools to scrape the site or to send enquiries in bulk.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'links',
    heading: 'Links to other sites',
    body: (
      <p>
        We may link to other websites or services. We don’t control them and aren’t responsible for their
        content or practices.
      </p>
    ),
  },
  {
    id: 'liability',
    heading: 'Our responsibility',
    body: (
      <p>
        We take care to keep the site accurate and available, but it is provided as it is and may occasionally
        be unavailable or contain errors. Nothing in these terms limits any right or liability that cannot be
        limited by law.
      </p>
    ),
  },
  ...(legal.governingLaw
    ? [
        {
          id: 'governing-law',
          heading: 'Governing law',
          body: <p>These terms are governed by {legal.governingLaw}.</p>,
        } satisfies LegalSection,
      ]
    : []),
  {
    id: 'changes-contact',
    heading: 'Changes and contact',
    body: (
      <p>
        We may update these terms from time to time; the date at the top shows the latest version. For any
        question about them, <ContactLine />.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      intro="The simple ground rules for using this website, and how an enquiry becomes a booking."
      sections={sections}
    />
  );
}
