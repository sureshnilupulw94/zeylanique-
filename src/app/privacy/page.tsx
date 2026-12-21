import type { Metadata } from 'next';
import Link from 'next/link';
import { legal } from '@/data/legal';
import { ContactLine, LegalPage, type LegalSection } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Zeylanique collects, uses and protects the personal information you share with us.',
  alternates: { canonical: '/privacy' },
  robots: legal.reviewed ? undefined : { index: false, follow: false },
};

const who = legal.entityName ?? 'Zeylanique';

const sections: LegalSection[] = [
  {
    id: 'who-we-are',
    heading: 'Who we are',
    body: (
      <>
        <p>
          This policy explains how {who} (“we”, “us”) handles personal information collected through this
          website. We design private, tailor-made journeys in Sri Lanka.
        </p>
        {legal.registeredAddress && <p>Our registered address is {legal.registeredAddress}.</p>}
        <p>
          For any question about your information, <ContactLine />.
        </p>
      </>
    ),
  },
  {
    id: 'what-we-collect',
    heading: 'What we collect',
    body: (
      <>
        <p>
          <strong>When you send an enquiry.</strong> The details you type into our enquiry form: your name,
          your email address, your phone number if you ask us to reply by phone or WhatsApp, your preferred way
          to be contacted, and whatever you tell us about the journey you have in mind (such as interests,
          timing, travelling party and any journeys or places you saved). Please don’t include sensitive
          information such as health details unless it is needed for your plans; if it is, tell us and we will
          handle it with care.
        </p>
        <p>
          <strong>Saved on your own device.</strong> If you save journeys or experiences to My Collection, or
          use the journey finder, your choices are kept in your browser’s local storage (under the names{' '}
          <code>zq:collection:v1</code> and <code>zq:prefs:v1</code>). This stays on your device. It is not
          sent to us unless you include it in an enquiry.
        </p>
        <p>
          <strong>Technical data.</strong> Like most websites, our hosting provider may keep ordinary server
          logs (for example IP address, browser type and the pages requested). We also use your IP address
          briefly to limit repeated form submissions and protect the site from spam. Our form includes a
          hidden field and a timing check for the same reason; these don’t identify you.
        </p>
      </>
    ),
  },
  {
    id: 'how-we-use-it',
    heading: 'How we use it, and why',
    body: (
      <>
        <ul>
          <li>To reply to your enquiry and, if you wish, prepare a proposal for your journey. We rely on your consent (the box you tick when you send the form) and on taking steps you have asked for.</li>
          <li>To keep the website secure and prevent spam or misuse, which is our legitimate interest in running a safe service.</li>
          <li>To meet legal obligations, such as keeping records the law requires.</li>
        </ul>
        <p>We don’t use your enquiry to send marketing unless you separately ask us to.</p>
      </>
    ),
  },
  {
    id: 'sharing',
    heading: 'Who we share it with',
    body: (
      <>
        <p>We share personal information only where it is needed:</p>
        <ul>
          <li>With service providers who help us run the site and handle enquiries, such as web hosting and, where we use them, email or customer-management tools. They may only use it on our instructions.</li>
          <li>If you go ahead with a journey, with the people who deliver it (for example accommodation, transport and guides), limited to what they need to look after you.</li>
          <li>With authorities or advisers where the law requires it, or to protect our legal rights.</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </>
    ),
  },
  {
    id: 'transfers',
    heading: 'Where your information goes',
    body: (
      <p>
        We are based in Sri Lanka and our providers may operate elsewhere, so your information may be
        processed in other countries. Where the law requires safeguards for such transfers, we use them.
      </p>
    ),
  },
  {
    id: 'retention',
    heading: 'How long we keep it',
    body: (
      <p>
        We keep enquiries for as long as we need them to reply to you, to plan and deliver a journey if you
        proceed, and to keep records we are legally required to keep. After that we delete or anonymise them.
        If you would like us to delete your enquiry sooner, tell us.
      </p>
    ),
  },
  {
    id: 'cookies-storage',
    heading: 'Cookies and local storage',
    body: (
      <>
        <p>
          This site does not set advertising or analytics cookies. The only things we store in your browser
          are the local-storage items described above, which exist so that your saved journeys and finder
          choices survive a page reload.
        </p>
        <p>
          You can remove saved items from the <Link href="/my-collection">My Collection</Link> page, or clear
          this site’s data in your browser settings at any time. If we introduce analytics or other tools
          later, we will update this page first and ask for your consent where the law requires it.
        </p>
      </>
    ),
  },
  {
    id: 'your-rights',
    heading: 'Your rights',
    body: (
      <>
        <p>
          Depending on where you live, data protection law may give you the right to ask us for a copy of
          your information, to correct it, to delete it, to restrict or object to how we use it, and to
          withdraw consent you have given. Withdrawing consent doesn’t affect what we did before you withdrew.
        </p>
        <p>
          To use any of these rights, <ContactLine />. You may also complain to your local data protection
          authority; we would, however, appreciate the chance to put things right first.
        </p>
      </>
    ),
  },
  {
    id: 'security',
    heading: 'Security and children',
    body: (
      <>
        <p>
          We use reasonable technical and organisational measures to protect your information, including
          validating form submissions and limiting repeated attempts. No online service is completely secure,
          so please share only what you are comfortable sending.
        </p>
        <p>This website is intended for adults planning travel. It is not directed at children.</p>
      </>
    ),
  },
  {
    id: 'other-sites',
    heading: 'Other websites and messaging apps',
    body: (
      <p>
        If you choose to contact us through WhatsApp or follow a link to another site, that service’s own
        privacy policy applies to what you do there.
      </p>
    ),
  },
  {
    id: 'changes',
    heading: 'Changes to this policy',
    body: (
      <p>
        We may update this policy from time to time. The date at the top shows when it last changed. For
        significant changes we will make this clear on the site.
      </p>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="What we collect when you plan a journey with us, why we collect it, and the choices you have. We have written it in plain language."
      sections={sections}
    />
  );
}
