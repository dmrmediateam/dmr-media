import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import CaseStudyLayout from '@/app/case-study/CaseStudyLayout'
import SEOWrapper from '@/components/SEOWrapper'
import { eaganLuxuryData, eaganSocialProof } from '@/data/case-studies/eagan-luxury-real-estate'

export const metadata: Metadata = {
  title: eaganLuxuryData.seo.title,
  description: eaganLuxuryData.seo.description,
  alternates: {
    canonical: eaganLuxuryData.seo.canonical,
  },
  openGraph: {
    title: `${eaganLuxuryData.client} | DMR Media Case Study`,
    description: eaganLuxuryData.seo.description,
    url: eaganLuxuryData.seo.canonical,
    images: [{ url: `https://www.dmrmedia.org${eaganLuxuryData.seo.ogImage}` }],
    type: 'article',
  },
}

const eyebrow = 'font-serif text-[11px] uppercase tracking-[0.22em] text-[var(--color-ink-400)]'
const rule = 'h-[2px] w-14 bg-gradient-to-r from-[var(--color-off-black)] via-[var(--color-off-black)]/55 to-transparent sm:w-20'

type Review = (typeof eaganSocialProof.reviews)[number]

/**
 * Horizontal take on the homepage review card: the St. Pete photo panel fades into
 * white (on the left on desktop, on top on phones), then the reviewer and quote.
 */
function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="relative grid overflow-hidden rounded-2xl border border-[var(--color-ink-200)] bg-white shadow-[0_1px_0_rgba(15,15,15,0.04)] md:grid-cols-[15rem_minmax(0,1fr)]">
      <div className="relative h-32 md:h-auto">
        <Image
          src="/images/Cities/Stpet.jpg"
          alt=""
          fill
          sizes="(min-width: 768px) 240px, 100vw"
          className="object-cover"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.38)_0%,rgba(0,0,0,0.12)_45%,rgba(255,255,255,0.9)_85%,#ffffff_100%)] md:bg-[linear-gradient(to_right,rgba(0,0,0,0.38)_0%,rgba(0,0,0,0.12)_45%,rgba(255,255,255,0.9)_85%,#ffffff_100%)]"
          aria-hidden
        />
        <span className="absolute left-5 top-5 font-serif text-xs font-medium uppercase tracking-[0.2em] text-[#FAFAF9] [text-shadow:_0_2px_8px_rgba(0,0,0,0.75)]">
          St. Petersburg, Florida
        </span>
      </div>

      <div className="relative flex flex-col p-6 md:p-8">
        <div className="flex items-center gap-4">
          {review.avatar ? (
            <Image src={review.avatar} alt={review.author} width={56} height={56} className="h-14 w-14 shrink-0 rounded-full object-cover" />
          ) : (
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[var(--surface-base)] font-serif text-base tracking-wide text-[var(--color-off-black)] ring-1 ring-[var(--color-ink-200)]"
              aria-hidden
            >
              {review.initials}
            </span>
          )}
          <div className="min-w-0">
            <p className="text-[var(--color-trust)]" aria-label="5 out of 5 stars">
              ★★★★★
            </p>
            <figcaption className="font-serif text-xl font-light leading-snug text-[var(--color-off-black)]">{review.author}</figcaption>
            <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-ink-400)]">
              {review.source} review{review.date ? ` · ${review.date}` : ''}
            </p>
          </div>
        </div>

        {review.title ? <p className="mt-5 font-serif text-lg font-light text-[var(--color-off-black)]">{review.title}</p> : null}
        <blockquote className={`${review.title ? 'mt-2' : 'mt-5'} font-serif text-[15px] leading-[1.8] text-[var(--color-ink-300)]`}>
          &ldquo;{review.text}&rdquo;
        </blockquote>

        <p className="mt-5 font-serif text-xs uppercase tracking-[0.2em] text-[var(--color-ink-300)]">Eagan Luxury</p>
      </div>
    </figure>
  )
}

export default function EaganLuxuryCaseStudy() {
  return (
    <SEOWrapper
      slug="/case-study/eagan-luxury-real-estate"
      title={eaganLuxuryData.seo.title}
      description={eaganLuxuryData.seo.description}
      datePublished={eaganLuxuryData.seo.datePublished}
      dateModified={eaganLuxuryData.seo.dateModified}
      schemaType="article"
    >
      <CaseStudyLayout data={eaganLuxuryData} />

      {/* Social proof: Bill & Debi's video, then every review */}
      <section className="border-t border-[var(--color-ink-200)] bg-white py-16 md:py-20" aria-labelledby="eagan-social-proof">
        <div className="container-max">
          <div className="mx-auto max-w-[820px]">
            <p className={`mb-3 ${eyebrow}`}>Social proof</p>
            <h2 id="eagan-social-proof" className="mb-6 font-serif text-2xl font-light leading-tight tracking-tight text-[var(--color-off-black)] md:text-3xl">
              In Debi &amp; Bill&apos;s words
            </h2>
            <div className={`mb-10 ${rule}`} aria-hidden />

            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-[var(--color-ink-200)] bg-black">
              <iframe
                className="absolute inset-0 h-full w-full"
                src={`https://www.youtube.com/embed/${eaganSocialProof.videoId}?rel=0&modestbranding=1`}
                title="William Breaden of Eagan Luxury on working with DMR Media"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>

            <div className="mt-10 grid gap-6">
              {eaganSocialProof.reviews.map((r, i) => (
                <ReviewCard key={i} review={r} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="border-t border-[var(--color-ink-200)] bg-[var(--surface-base)] py-20 md:py-28" aria-labelledby="eagan-cta">
        <div className="container-max">
          <div className="mx-auto max-w-[820px] text-center">
            <p className={eyebrow}>Your market</p>
            <h2 id="eagan-cta" className="mt-4 font-serif text-3xl font-light leading-tight tracking-tight text-[var(--color-off-black)] md:text-4xl">
              Is your website just sitting there?
            </h2>
            <div className={`mx-auto mt-6 ${rule}`} aria-hidden />
            <p className="mx-auto mt-6 max-w-xl font-serif text-base leading-relaxed text-[var(--color-ink-300)]">
              Debi &amp; Bill&apos;s websites were just sitting there before we rebuilt them into a sales machine. If yours is
              too, book a call with our team and we&apos;ll show you what we would fix first.
            </p>
            <Link
              href="/calendar"
              className="mt-9 inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--color-off-black)] px-10 font-serif text-[11px] uppercase tracking-[0.2em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-off-black)]/90 hover:shadow-md motion-reduce:hover:translate-y-0"
            >
              Book a call
            </Link>
          </div>
        </div>
      </section>
    </SEOWrapper>
  )
}
