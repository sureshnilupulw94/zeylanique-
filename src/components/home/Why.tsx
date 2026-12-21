import { Reveal } from '@/components/ui/Reveal';

// Each statement must be true of the business. Confirm before launch (see checklist).
const items = [
  ['Entirely bespoke', 'Your journey is created around your interests, pace and preferred way of travelling.'],
  ['Personally selected stays', 'From intimate boutique hotels to secluded villas, places chosen to complement your journey.'],
  ['Private travel', 'Explore Sri Lanka at your own pace, with a private chauffeur-guide.'],
  ['Concierge support', 'Expert assistance before and during your journey.'],
  ['Local knowledge', 'Routes shaped by the island’s regions and seasons, not a fixed circuit.'],
  ['Transparent pricing', 'What is and isn’t included is made clear before you decide.'],
];

export function Why() {
  return (
    <section className="section cashmere" aria-labelledby="why-h">
      <div className="container">
        <Reveal className="stack" >
          <p className="eyebrow">Why travel with us</p>
          <h2 id="why-h" className="h2" style={{ maxWidth: '16ch' }}>Considered, from the first conversation.</h2>
        </Reveal>
        <ul className="why">
          {items.map(([t, d]) => <Reveal as="li" key={t}><h3>{t}</h3><p>{d}</p></Reveal>)}
        </ul>
      </div>
    </section>
  );
}
