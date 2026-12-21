'use client';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { MediaFrame } from '@/components/ui/MediaFrame';
import type { Media } from '@/types';

const chapters: { caption: string; media: Media }[] = [
  { caption: 'Sigiriya · Cultural Triangle', media: { alt: 'Sigiriya through morning mist', scene: 'rock' } },
  { caption: 'Hill Country · Tea estates', media: { alt: 'Mist-covered tea plantations', scene: 'tea' } },
  { caption: 'Southern plains · Wildlife', media: { alt: 'Elephants at golden hour', scene: 'wildlife' } },
  { caption: 'Ella · Nine Arch Bridge', media: { alt: 'Nine Arch Bridge among the hills', scene: 'bridge' } },
  { caption: 'South Coast · Indian Ocean', media: { alt: 'Secluded beach at sunrise', scene: 'coast' } },
];

export function Hero() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false); }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setI((n) => (n + 1) % chapters.length), 7000);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <section className="hero" aria-label="Introduction">
      {chapters.map((c, n) => (
        <div key={c.caption} className="hero__slide" data-active={n === i} aria-hidden={n !== i}>
          <MediaFrame media={c.media} priority={n === 0} sizes="100vw" />
        </div>
      ))}
      <div className="container">
        <div className="hero__content">
          <p className="eyebrow">Private &amp; bespoke journeys through Sri Lanka</p>
          <h1 className="display">Sri Lanka,<br /><em>Beyond the Ordinary.</em></h1>
          <p className="lead" style={{ color: 'var(--ivory-200)' }}>
            Discover an island of extraordinary beauty through private journeys, exceptional stays and experiences curated entirely around you.
          </p>
          <div className="hero__ctas">
            <Button href="/journeys" variant="premium">Explore Our Journeys</Button>
            <Button href="/contact?intent=design" variant="secondary">Design Your Journey</Button>
          </div>
        </div>
      </div>
      <div className="hero__controls">
        <span className="hero__caption" aria-live="off">{chapters[i].caption}</span>
        <div className="hero__chapters" role="group" aria-label="Hero chapters">
          {chapters.map((c, n) => (
            <button key={c.caption} aria-label={`Show chapter ${n + 1}: ${c.caption}`} aria-current={n === i} onClick={() => setI(n)} />
          ))}
        </div>
        <button className="icon-btn" aria-label={playing ? 'Pause hero slideshow' : 'Play hero slideshow'} onClick={() => setPlaying((p) => !p)}>
          {playing
            ? <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><rect x="2" y="1" width="3.5" height="12" /><rect x="8.5" y="1" width="3.5" height="12" /></svg>
            : <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d="M3 1l10 6-10 6z" /></svg>}
        </button>
      </div>
    </section>
  );
}
