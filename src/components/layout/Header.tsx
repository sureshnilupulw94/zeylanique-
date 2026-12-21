'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Lotus } from '@/components/brand/Lotus';
import { useCollection } from '@/lib/collection';

const NAV = [
  { href: '/journeys', label: 'Journeys' },
  { href: '/#experiences', label: 'Experiences' },
  { href: '/#atlas', label: 'Island Atlas' },
  { href: '/contact', label: 'Concierge' },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const { count } = useCollection();
  const solid = scrolled || pathname !== '/';

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); } };
    window.addEventListener('keydown', esc);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', esc); };
  }, [open]);

  return (
    <>
      <header className="site-header" data-solid={solid}>
        <div className="container site-header__inner">
          <Link href="/" className="logo" aria-label="Zeylanique, home">
            <Lotus size={34} /><span className="logo__word">ZEYLANIQUE</span>
          </Link>
          <nav className="nav" aria-label="Primary">
            {NAV.map((n) => <Link key={n.href} href={n.href} aria-current={pathname === n.href ? 'page' : undefined}>{n.label}</Link>)}
          </nav>
          <div className="header-actions">
            <Link href="/my-collection" className="collection-link" aria-label={`My Collection, ${count} saved`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" /></svg>
              {count > 0 && <span className="count" aria-hidden="true">{count}</span>}
            </Link>
            <Link href="/contact?intent=design" className="btn btn--primary">Plan My Journey</Link>
            <button ref={toggleRef} className="menu-toggle" aria-label="Open menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(true)}>
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className="mobile-menu" data-open={open} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open} {...(!open ? { inert: '' as unknown as boolean } : {})}>
        <div className="mobile-menu__top">
          <span className="logo"><Lotus size={32} /><span className="logo__word">ZEYLANIQUE</span></span>
          <button ref={closeRef} className="icon-btn" aria-label="Close menu" onClick={() => { setOpen(false); toggleRef.current?.focus(); }}>
            <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" fill="none" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" /></svg>
          </button>
        </div>
        <nav aria-label="Mobile">
          {NAV.map((n, i) => <Link key={n.href} href={n.href} style={{ ['--i' as string]: i }} onClick={() => setOpen(false)}>{n.label}</Link>)}
          <Link href="/my-collection" style={{ ['--i' as string]: NAV.length }} onClick={() => setOpen(false)}>My Collection{count ? ` (${count})` : ''}</Link>
        </nav>
        <div className="mobile-menu__foot">
          <Link href="/contact?intent=design" className="btn btn--premium" onClick={() => setOpen(false)}>Plan My Journey</Link>
        </div>
      </div>
    </>
  );
}
