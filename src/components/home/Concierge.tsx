import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { site } from '@/data/site';

export function Concierge() {
  return (
    <section className="section dark" aria-labelledby="con-h" id="enquire">
      <div className="container">
        <div className="concierge">
          <div className="stack">
            <p className="eyebrow">Your private travel concierge</p>
            <h2 id="con-h" className="h2">Every exceptional journey <em>begins with a conversation.</em></h2>
            <p className="lead">Tell us what you imagine, and let us create a private journey through Sri Lanka that feels entirely your own.</p>
            <ul className="contact-list">
              <li>No obligation. Share as much or as little as you like.</li>
              {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
              {site.phone && <li><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></li>}
              {site.whatsapp && <li><a href={`https://wa.me/${site.whatsapp}`} rel="noopener">Speak to our concierge on WhatsApp</a></li>}
            </ul>
          </div>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
