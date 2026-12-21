import type { Metadata } from 'next';
import { Quiz } from '@/components/quiz/Quiz';
import { interestOptions, journeyList, places } from '@/lib/atlas';
import s from '@/components/destinations/atlas.module.css';

export const metadata: Metadata = {
  title: 'Travel Style Quiz',
  description: 'Six short questions to find the kind of Sri Lanka journey that suits you. A simple, transparent points tally.',
  alternates: { canonical: '/travel-style-quiz' },
};

export default function QuizPage() {
  return (
    <div className={s.page}>
      <header className={s.head}>
        <p className={s.eyebrow}>Travel style</p>
        <h1 className={s.title}>What kind of traveller are you?</h1>
        <p className={s.intro}>
          Six short questions, each one skippable. Every answer adds points to a theme and we show you the tally. It
          is a simple score, not artificial intelligence. There is no email or account, and your answers stay on this device.
        </p>
      </header>
      <noscript>
        <p>The quiz needs JavaScript. You can still <a href="/plan-your-journey">plan a journey</a> or <a href="/contact">write to us</a>.</p>
      </noscript>
      <div style={{ maxWidth: 760 }}>
        <Quiz places={places} interests={interestOptions} journeys={journeyList} />
      </div>
    </div>
  );
}
