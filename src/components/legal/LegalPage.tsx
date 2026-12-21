import type { ReactNode } from 'react';
import Link from 'next/link';
import { legal, formatUpdated } from '@/data/legal';
import s from './legal.module.css';

export type LegalSection = { id: string; heading: string; body: ReactNode };

/** "email us at … or use the enquiry form", degrading to the form alone if no email is configured. */
export function ContactLine() {
  return legal.privacyEmail ? (
    <>
      email <a href={`mailto:${legal.privacyEmail}`}>{legal.privacyEmail}</a> or use our{' '}
      <Link href="/contact">enquiry form</Link>
    </>
  ) : (
    <>
      use our <Link href="/contact">enquiry form</Link>
    </>
  );
}

export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  const updated = legal.reviewed ? formatUpdated(legal.updated) : null;

  return (
    <div className={s.page}>
      <header className={s.head}>
        <p className={s.eyebrow}>{eyebrow}</p>
        <h1 className={s.title}>{title}</h1>
        <p className={s.intro}>{intro}</p>
        {updated && <p className={s.meta}>Last updated {updated}</p>}
        {!legal.reviewed && (
          <p className={s.draft} role="note">
            <strong>Draft.</strong> This page is awaiting review by the business and its legal adviser and is
            not yet in force. It is hidden from search engines.
          </p>
        )}
      </header>

      <nav className={s.toc} aria-label={`${title} contents`}>
        <ol>
          {sections.map((sec) => (
            <li key={sec.id}>
              <a href={`#${sec.id}`}>{sec.heading}</a>
            </li>
          ))}
        </ol>
      </nav>

      <div className={s.body}>
        {sections.map((sec) => (
          <section key={sec.id} id={sec.id} aria-labelledby={`${sec.id}-h`} className={s.section}>
            <h2 id={`${sec.id}-h`}>{sec.heading}</h2>
            {sec.body}
          </section>
        ))}
      </div>
    </div>
  );
}
