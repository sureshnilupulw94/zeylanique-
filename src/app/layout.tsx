import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import '@/styles/tokens.css';
import '@/styles/globals.css';
import '@/styles/new-sections.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ConciergeWidget } from '@/components/layout/ConciergeWidget';
import { GoldDefs } from '@/components/brand/Lotus';
import { BrandReveal } from '@/components/brand/BrandReveal';
import { CurrencyProvider } from '@/components/currency/CurrencyProvider';
import { site } from '@/data/site';

const display = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500', '600'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' });
const body = Manrope({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-body', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Zeylanique | Private & Bespoke Journeys Through Sri Lanka', template: '%s | Zeylanique' },
  description: 'Private, tailor-made journeys through Sri Lanka: exceptional stays, private chauffeur-guides and experiences curated entirely around you.',
  openGraph: { type: 'website', siteName: 'Zeylanique', locale: 'en_GB' },
};

const jsonLd = { '@context': 'https://schema.org', '@type': 'TravelAgency', name: 'Zeylanique', url: site.url, description: 'Private, bespoke travel in Sri Lanka.' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB" className={`${display.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <BrandReveal />
        <CurrencyProvider>
          <GoldDefs />
          <a className="skip-link" href="#main">Skip to content</a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <ConciergeWidget />
        </CurrencyProvider>
      </body>
    </html>
  );
}
