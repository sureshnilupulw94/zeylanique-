'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/data/site';
import { Lotus } from '@/components/brand/Lotus';

export function ConciergeWidget() {
  const [open, setOpen] = useState(false);
  const btn = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    window.addEventListener('keydown', esc); return () => window.removeEventListener('keydown', esc);
  }, [open]);
  return (
    <div className="widget">
      {open && (
        <div className="widget__panel" role="dialog" aria-label="Your Private Concierge">
          <h2 className="serif" style={{ fontSize: '1.5rem', marginBottom: '.3rem' }}>Your Private Concierge</h2>
          <p className="note" style={{ marginBottom: '.6rem' }}>How may we assist you?</p>
          {site.whatsapp && <a href={`https://wa.me/${site.whatsapp}`} rel="noopener">Chat on WhatsApp</a>}
          <Link href="/contact" onClick={() => setOpen(false)}>Send an enquiry</Link>
          <Link href="/contact?intent=design" onClick={() => setOpen(false)}>Continue planning my journey</Link>
          <Link href="/my-collection" onClick={() => setOpen(false)}>View My Collection</Link>
        </div>
      )}
      <button ref={btn} className="widget__btn" aria-expanded={open} aria-label={open ? 'Close concierge' : 'Open private concierge'} onClick={() => setOpen((o) => !o)}>
        <Lotus size={28} />
      </button>
    </div>
  );
}
