'use client';
import { useState } from 'react';
import { experiences } from '@/data/experiences';
import { MediaFrame } from '@/components/ui/MediaFrame';
import { EditorialLink } from '@/components/ui/Button';

export function Experiences() {
  const [active, setActive] = useState(0);
  return (
    <section id="experiences" className="section" aria-labelledby="exp-h">
      <div className="container">
        <p className="eyebrow">Ways to travel</p>
        <h2 id="exp-h" className="h2" style={{ marginTop: '1rem' }}>Experiences Beyond <em>the Expected.</em></h2>
        <p className="lead" style={{ marginTop: '1.2rem' }}>Choose what draws you to Sri Lanka. We will weave your favourite experiences into a journey entirely your own.</p>
        <div className="exp">
          {experiences.map((e, n) => (
            <article key={e.id} className="exp__panel" data-active={n === active} onMouseEnter={() => setActive(n)}>
              <MediaFrame media={e.media} sizes="(max-width:800px) 80vw, 40vw" />
              <button className="exp__toggle" aria-expanded={n === active} aria-label={e.title} onClick={() => setActive(n)} onFocus={() => setActive(n)} />
              <span className="exp__label" aria-hidden="true">{e.title}</span>
              <div className="exp__body">
                <h3>{e.title}</h3>
                <hr className="gold-rule" />
                <p>{e.blurb}</p>
                <EditorialLink href={`/journeys?interest=${e.id}`}>Explore</EditorialLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
