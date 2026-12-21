import Link from 'next/link';
import { Lotus } from '@/components/brand/Lotus';
import { site } from '@/data/site';
import { LankaClock } from './LankaClock';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link href="/" className="logo" style={{ color: 'var(--ivory-100)' }}><Lotus size={40} /><span className="logo__word">ZEYLANIQUE</span></Link>
            <p style={{ marginTop: '1.2rem', maxWidth: '28ch', fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.35rem', lineHeight: 1.3 }}>
              Every detail considered. Every journey entirely yours.
            </p>
          </div>
          <nav aria-label="Journeys"><h4>Journeys</h4><ul>
            <li><Link href="/journeys">Signature journeys</Link></li>
            <li><Link href="/contact?intent=design">Design your journey</Link></li>
          </ul></nav>
          <nav aria-label="Discover"><h4>Discover</h4><ul>
            <li><Link href="/#experiences">Experiences</Link></li>
            <li><Link href="/#atlas">Island Atlas</Link></li>
            <li><Link href="/my-collection">My Collection</Link></li>
          </ul></nav>
          <div><h4>Private concierge</h4><ul>
            {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
            {site.phone && <li><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>}
            {site.whatsapp && <li><a href={`https://wa.me/${site.whatsapp}`} rel="noopener">WhatsApp</a></li>}
            <li><Link href="/contact">Send an enquiry</Link></li>
          </ul><LankaClock /></div>
        </div>
        <div className="footer__base">
          <span>© {new Date().getFullYear()} Zeylanique. All rights reserved.</span>
          <span>Prices shown are indicative and confirmed in your personal proposal.</span>
        </div>
      </div>
    </footer>
  );
}
