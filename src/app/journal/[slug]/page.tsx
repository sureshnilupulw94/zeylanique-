import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/seo/JsonLd'
import { Art } from '@/components/ui/Art'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { articleBySlug, liveArticles } from '@/data/journal'
import { readingMinutes } from '@/lib/journal'
import { formatIsoDate } from '@/lib/validate'
import type { SceneName } from '@/lib/scenes'
import e from '@/components/ui/editorial.module.css'

export const dynamicParams = false
export const generateStaticParams = () => liveArticles().map((a) => ({ slug: a.slug }))

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = articleBySlug(params.slug)
  if (!a) return {}
  return {
    title: a.title,
    description: a.dek,
    alternates: { canonical: `/journal/${a.slug}` },
    openGraph: { type: 'article', publishedTime: a.published ?? undefined, authors: [a.author] },
  }
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const a = articleBySlug(params.slug)
  if (!a) notFound()
  return (
    <article className={e.wrap}>
      <Breadcrumbs items={[{ label: 'Journal', href: '/journal' }, { label: a.title }]} />
      <header className={e.head} style={{ marginTop: '1.5rem' }}>
        <p className={e.meta}>
          {formatIsoDate(a.published as string)} · {readingMinutes(a)} min read
        </p>
        <h1 className={e.h2}>{a.title}</h1>
        <p className={e.text}>{a.dek}</p>
        <p className={e.meta}>By {a.author}{a.authorRole ? `, ${a.authorRole}` : ''}</p>
      </header>
      <div className={e.media} style={{ aspectRatio: '16 / 9', marginBottom: '0.5rem' }}>
        <Art scene={a.scene as SceneName} ratio="16x9" priority sizes="(min-width: 72rem) 72rem, 100vw" />
      </div>
      <p className={e.cap}>Illustrative artwork</p>
      <div className={e.prose} style={{ marginTop: '2.5rem' }}>
        {a.body.map((b, i) =>
          b.type === 'h2' ? <h2 key={i}>{b.text}</h2>
          : b.type === 'quote' ? (
            <blockquote key={i} className={e.quote}><p>{b.text}</p>{b.cite && <footer>{b.cite}</footer>}</blockquote>
          ) : <p key={i}>{b.text}</p>,
        )}
      </div>
      <div className={e.actions}>
        <Link href="/plan-your-journey" className={e.btn}>Plan your journey</Link>
        <Link href="/journal" className={e.btnGhost}>More from the journal</Link>
      </div>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.dek,
        datePublished: a.published, author: { '@type': 'Person', name: a.author },
      }} />
    </article>
  )
}
