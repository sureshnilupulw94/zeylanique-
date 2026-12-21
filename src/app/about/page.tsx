import type { Metadata } from 'next';
import Link from 'next/link';
import { ArtPicture } from '@/components/ui/ArtPicture';
import { about } from '@/data/about';
import s from './about.module.css';

export const metadata: Metadata = {
  title: 'About',
  description: 'How Zeylanique approaches private, tailor-made travel in Sri Lanka, and how a journey comes together.',
  alternates: { canonical: '/about' },
};

const principles = [
  { t: 'Fewer places, travelled well', d: 'Sri Lanka is small enough to tempt you into seeing everything. We would rather suggest longer stays in fewer places, so each one has room to become a memory instead of a stop.' },
  { t: 'Designed around you', d: 'Your interests, your pace and the season you can travel come first. The journey designer on this site is the start of a conversation, not a replacement for it.' },
  { t: 'Respect for what we visit', d: 'Wildlife is wild, temples are living places of worship, and the people you meet have lives of their own. We plan encounters that keep a respectful distance.' },
  { t: 'Honest about the unknowable', d: 'Weather, wildlife and trains keep their own timetables. We will tell you what is likely and never promise what is not ours to promise.' },
];

const steps = [
  { t: 'Tell us', d: 'Use the journey designer, or simply write to us. Rough ideas are welcome.' },
  { t: 'Receive a proposal', d: 'Where we can help, we reply with a written proposal shaped around what you told us.' },
  { t: 'Refine together', d: 'Adjust it until it feels right. Nothing is booked until we have confirmed it in writing and you have accepted the booking conditions.' },
  { t: 'Travel', d: 'The details of your journey are confirmed in writing before you go.' },
];

export default function AboutPage() {
  return (
    <article className={s.page}>
      <header className={s.head}>
        <p className={s.eyebrow}>About Zeylanique</p>
        <h1 className={s.title}>A quieter way to know Sri Lanka</h1>
        <p className={s.intro}>
          Zeylanique designs private, tailor-made journeys in Sri Lanka. We believe a few places understood properly
          are worth more than many seen in passing.
        </p>
      </header>

      <ArtPicture scene="citadel" priority />

      <section className={s.split} aria-labelledby="principles-h">
        <h2 id="principles-h" className={s.h2}>What we believe</h2>
        <ol className={s.principles}>
          {principles.map((p, i) => (
            <li key={p.t}>
              <span className={s.num} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {about.story && about.story.length > 0 && (
        <section className={s.split} aria-labelledby="story-h">
          <h2 id="story-h" className={s.h2}>Our story</h2>
          <div className={s.prose}>{about.story.map((para, i) => <p key={i}>{para}</p>)}</div>
        </section>
      )}

      <section className={s.split} aria-labelledby="how-h">
        <h2 id="how-h" className={s.h2}>How a journey comes together</h2>
        <ol className={s.principles}>
          {steps.map((st, i) => (
            <li key={st.t}>
              <span className={s.num} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{st.t}</h3>
              <p>{st.d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={s.split} aria-labelledby="resp-h">
        <h2 id="resp-h" className={s.h2}>Travelling responsibly</h2>
        <div className={s.prose}>
          <p>These are the standards we plan to. If you ever feel an experience falls short of them, please tell us.</p>
          <ul>
            <li>Wildlife is watched, never chased, fed or touched, and we never promise a sighting.</li>
            <li>We share guidance on dress and conduct for sacred sites before you visit them.</li>
            <li>If a place is outside its usual best months for your dates, we say so rather than hide it.</li>
          </ul>
        </div>
      </section>

      {about.team.length > 0 && (
        <section className={s.split} aria-labelledby="team-h">
          <h2 id="team-h" className={s.h2}>The people</h2>
          <ul className={s.team}>
            {about.team.map((m) => (
              <li key={m.name}>
                <h3>{m.name}</h3>
                <p className={s.role}>{m.role}</p>
                <p>{m.bio}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className={s.cta}>
        <h2>Begin a conversation</h2>
        <p>Tell us how you would like to travel, or write to us directly.</p>
        <div className={s.ctaRow}>
          <Link href="/plan-your-journey" className={s.ctaBtn}>Plan your journey</Link>
          <Link href="/contact" className={s.ctaLink}>Contact us</Link>
        </div>
      </section>
    </article>
  );
}
