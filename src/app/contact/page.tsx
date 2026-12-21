import type { Metadata } from 'next';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { destinationById } from '@/data/destinations';
import { site } from '@/data/site';

export const metadata: Metadata = { title: 'Private Consultation & Enquiries', description: 'Tell us what you imagine and a travel designer will create a private journey through Sri Lanka around you.' };

export default function Contact({ searchParams }: { searchParams: Record<string, string | undefined> }) {
  const names = (searchParams.stops ?? '').split(',').map((id) => destinationById(id)?.name).filter(Boolean);
  const message = names.length ? `I'd like to include: ${names.join(', ')}.` : '';
  return (
    <section className="section page-top">
      <div className="container">
        <div className="concierge">
          <div className="stack">
            <p className="eyebrow">Your private travel concierge</p>
            <h1 className="h2">Every exceptional journey <em>begins with a conversation.</em></h1>
            <p className="lead">Share what you imagine. A travel designer will reply personally.</p>
            <ul className="contact-list" style={{ color: 'var(--text-secondary)' }}>
              {site.email && <li><a style={{ color: 'inherit' }} href={`mailto:${site.email}`}>{site.email}</a></li>}
              {site.phone && <li><a style={{ color: 'inherit' }} href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>}
              {site.whatsapp && <li><a style={{ color: 'inherit' }} href={`https://wa.me/${site.whatsapp}`} rel="noopener">WhatsApp</a></li>}
            </ul>
          </div>
          <EnquiryForm defaults={{ journey: searchParams.journey, message }} />
        </div>
      </div>
    </section>
  );
}
