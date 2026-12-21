import { Button } from '@/components/ui/Button';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { Reveal } from '@/components/ui/Reveal';

export function Philosophy() {
  return (
    <section className="section" aria-labelledby="phil-h">
      <div className="container">
        <div className="split">
          <Reveal className="philosophy__media">
            <div className="frame arch philosophy__main"><MediaFrame media={{ alt: 'A colonial bungalow above misted hills', scene: 'tea' }} sizes="(max-width:860px) 100vw, 40vw" /></div>
            <div className="frame philosophy__inset"><MediaFrame media={{ alt: 'Tea poured into porcelain', scene: 'wellness' }} sizes="20vw" /></div>
          </Reveal>
          <Reveal className="stack">
            <p className="eyebrow">The Zeylanique difference</p>
            <h2 id="phil-h" className="h2">The Art of <em>Travelling Well.</em></h2>
            <svg viewBox="0 0 220 12" width="220" height="12" aria-hidden="true"><path className="draw" pathLength={1} d="M0 6 C40 0 70 12 110 6 S180 0 220 6" fill="none" stroke="url(#zq-gold)" strokeWidth="1.2" /></svg>
            <p className="lead">We believe true luxury is found in the freedom to travel entirely your way.</p>
            <p style={{ maxWidth: '40rem', color: 'var(--text-secondary)' }}>From the mist-covered hills of Ceylon to the secluded shores of the Indian Ocean, we create private journeys that reveal Sri Lanka at its most extraordinary. Every detail is considered, every experience personally curated, and every journey designed around you.</p>
            <Button href="/contact?intent=design" variant="secondary">Begin a Conversation</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
