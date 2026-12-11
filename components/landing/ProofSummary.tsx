'use client'

import Image from 'next/image'
import { useState } from 'react'
import { reviews } from '@/components/ReviewsAggregate'
import { TOP_WEBSITES } from '@/components/TopWebsites'
import { videoTestimonials } from '@/components/VideoTestimonials'

/**
 * One compact proof block: the numbers, the website designs, the client videos,
 * and every Google + Trustpilot review as masonry blocks stacked down the page.
 * A simplified stand-in for the separate proof sections on the longer pages.
 */

const INTER = '![font-family:var(--font-inter),ui-sans-serif,system-ui,sans-serif]'

const STATS = [
  { value: '#1', label: 'Real estate marketing agency on SEMrush & Lister' },
  { value: '$10.47M', label: 'more Volume for Eagan Luxury in 2026 (+40%)' },
  { value: '5/5', label: 'stars on Trustpilot & Google' },
] as const

const youtubeFrame = (videoId: string) => `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`

function Stars({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <span className="flex gap-0.5 text-[var(--color-trust)]" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} className={className} viewBox="0 0 20 20" fill="currentColor">
          <path d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.07 3.29a1 1 0 0 0 .95.69h3.46c.97 0 1.37 1.24.59 1.81l-2.8 2.03a1 1 0 0 0-.36 1.12l1.07 3.29c.3.92-.76 1.69-1.54 1.12l-2.8-2.03a1 1 0 0 0-1.18 0l-2.8 2.03c-.78.57-1.84-.2-1.54-1.12l1.07-3.29a1 1 0 0 0-.36-1.12L2.98 8.72c-.78-.57-.38-1.81.59-1.81h3.46a1 1 0 0 0 .95-.69l1.07-3.29Z" />
        </svg>
      ))}
    </span>
  )
}

function Label({ children }: { children: string }) {
  return <p className="gg-eyebrow gg-eyebrow--strong">{children}</p>
}

/** A video frame that swaps to the YouTube player on click. */
function VideoCard({ video }: { video: (typeof videoTestimonials)[number] }) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className="min-w-0">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${video.videoId}?autoplay=1&rel=0&modestbranding=1`}
            title={`${video.name} on working with DMR Media`}
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        ) : (
          <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0" aria-label={`Play ${video.name}'s video`}>
            <Image src={youtubeFrame(video.videoId)} alt="" fill sizes="(min-width: 768px) 360px, 100vw" className="object-cover" />
            <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/15">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white">
                <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5 text-[var(--color-off-black)]" fill="currentColor" aria-hidden>
                  <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z" />
                </svg>
              </span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3">
        <p className="gg-body !text-[15px] !leading-snug !text-[var(--color-off-black)]">&ldquo;{video.highlight}&rdquo;</p>
        <p className={`mt-1.5 ${INTER} text-xs !text-[var(--gg-text-muted)]`}>
          {video.name} · {video.agency}
        </p>
      </figcaption>
    </figure>
  )
}

/** A masonry block: natural height, so short and long reviews stack like Lego. */
function ReviewCard({ review }: { review: (typeof reviews)[number] }) {
  return (
    <li className="mb-4 list-none break-inside-avoid">
      <article className="rounded-2xl border border-[var(--color-ink-200)] bg-white p-5">
        <div className="flex items-center justify-between gap-3">
          <Stars />
          <span className={`${INTER} text-[10px] font-semibold uppercase tracking-[0.14em] !text-[var(--gg-text-muted)]`}>{review.source}</span>
        </div>
        <blockquote className="gg-body mt-3 line-clamp-[10] !text-[14px] !leading-relaxed">&ldquo;{review.text}&rdquo;</blockquote>
        <p className={`mt-4 ${INTER} text-sm font-semibold !text-[var(--color-off-black)]`}>
          {review.name}
          {review.company ? <span className="font-normal !text-[var(--gg-text-muted)]"> · {review.company}</span> : null}
        </p>
      </article>
    </li>
  )
}

/**
 * `inline` drops the section's own background, border, and width so the proof
 * flows inside a page's existing column (e.g. under a "Step 4" heading).
 */
export default function ProofSummary({ inline = false }: { inline?: boolean }) {
  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length

  return (
    <section
      className={inline ? '' : 'border-t border-[var(--color-ink-200)] bg-white py-14 md:py-20'}
      aria-label="Results, websites, client videos, and reviews"
    >
      <div className={inline ? '' : 'mx-auto max-w-5xl px-4 sm:px-6'}>
        {/* Numbers */}
        <dl className="grid grid-cols-1 gap-y-6 sm:grid-cols-3 sm:gap-x-6">
          {STATS.map((s) => (
            <div key={s.value} className="border-l border-[var(--color-ink-200)] pl-4">
              <dt className="gg-display text-4xl font-light leading-none">{s.value}</dt>
              <dd className={`mt-2 ${INTER} text-xs leading-snug !text-[var(--gg-text-muted)]`}>{s.label}</dd>
            </div>
          ))}
        </dl>

        {/* Website designs */}
        <div className="mt-14 md:mt-16">
          <Label>Website designs</Label>
          <ul className="mt-5 grid list-none grid-cols-2 gap-4 p-0 md:grid-cols-4">
            {TOP_WEBSITES.map((site) => (
              <li key={site.id} className="min-w-0">
                <a href={site.href} target="_blank" rel="nofollow noopener noreferrer" className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[var(--color-ink-200)] bg-[var(--surface-base)]">
                    <Image
                      src={site.image}
                      alt={`${site.domain} website designed by DMR Media`}
                      fill
                      sizes="(min-width: 768px) 240px, 50vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
                    />
                  </div>
                  <p className={`mt-2 truncate ${INTER} text-xs font-medium !text-[var(--color-off-black)]`}>
                    {site.domain} <span aria-hidden>↗</span>
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Client videos */}
        <div className="mt-14 md:mt-16">
          <Label>Client videos</Label>
          <div className="mt-5 grid gap-6 md:grid-cols-2">
            {videoTestimonials.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </div>

        {/* Review aggregate, then every review as masonry columns */}
        <div className="mt-14 md:mt-16">
          <Label>Reviews</Label>
          <div className="mt-3 flex items-center gap-3">
            <span className="gg-display text-5xl font-light leading-none">{average.toFixed(1)}</span>
            <Stars className="h-4 w-4" />
          </div>
          <ul className={`mt-6 columns-1 gap-4 p-0 sm:columns-2 ${inline ? '' : 'lg:columns-3'}`} aria-label="Client reviews">
            {reviews.map((r) => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
