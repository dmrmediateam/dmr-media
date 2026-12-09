'use client'

import Image from 'next/image'
import { useCallback, useState } from 'react'
import ClientLogosSlider from '@/components/ClientLogosSlider'
import { ChannelLandingHeader } from '@/components/landing/ChannelLandingPageContent'
import LeadQuiz from '../lead-quiz/LeadQuiz'
import QuizProof from '../lead-quiz/QuizProof'
import RoadmapGraphic from '../lead-quiz/RoadmapGraphic'
import SystemClip from '../lead-quiz/SystemClip'
import { useHideSiteChrome } from '../lead-quiz/useLandingChrome'

const INTER = '![font-family:var(--font-inter),ui-sans-serif,system-ui,sans-serif]'

/** Same $10M, two price points: half the closings at twice the price. */
const PRICE_POINTS = [
  { price: '$500K', closings: '20', label: 'closings for $10M' },
  { price: '$1M', closings: '10', label: 'closings for $10M' },
] as const

/**
 * Up-market angle of the lead quiz: same quiz popup, flows, and results pages as
 * /landing/lead-quiz. Leads are tagged quiz_variant=upmarket and report the general
 * quiz page as their submission page, so the CRM treats them as lead-quiz leads.
 */
export default function QuizUpmarketPage() {
  useHideSiteChrome()
  const [open, setOpen] = useState(false)
  const start = useCallback(() => setOpen(true), [])
  const close = useCallback(() => setOpen(false), [])

  return (
    <div className="google-general-landing min-h-screen bg-[var(--surface-base)] text-[var(--color-off-black)]">
      <ChannelLandingHeader applyLabel="Take the quiz" onApply={start} />

      <main className="px-4 pt-28 sm:px-6 sm:pt-36">
        <section id="hero-form" className="mx-auto max-w-2xl scroll-mt-28 text-center">
          <p className="gg-eyebrow gg-eyebrow--strong">60-second quiz</p>
          <h1 className="gg-display mt-4 text-[2.4rem] font-light leading-[1.06] tracking-tight sm:text-5xl md:text-[3.5rem]">
            The next $10M won&apos;t come from more deals. It comes from <em className="italic">bigger ones</em>.
          </h1>
          <p className="gg-body gg-body-lg mx-auto mt-5 max-w-xl">
            Answer 8 questions. See where you stand today and the path to your first (or next) $5M listing.
          </p>

          <button
            type="button"
            onClick={start}
            className={`mt-9 inline-flex min-h-[60px] w-full max-w-sm items-center justify-center gap-2 rounded-full bg-[var(--color-off-black)] px-10 ${INTER} text-base font-semibold !text-white shadow-[0_16px_40px_-16px_rgba(15,15,15,0.6)] [&_*]:![font-family:var(--font-inter),ui-sans-serif,system-ui,sans-serif] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none sm:w-auto`}
          >
            Start the quiz <span aria-hidden className="!text-white">→</span>
          </button>

          <div className="mt-6 flex items-center justify-center gap-3">
            <div className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-white shadow-sm">
              <Image src="/images/team/andrew-rohm-quiz-avatar.webp" alt="" fill sizes="40px" className="object-cover" />
            </div>
            <p className="gg-body text-left !text-xs !leading-snug !text-[var(--gg-text-muted)]">
              8 quick questions with Andrew Rohm,
              <br />
              founder of DMR Media
            </p>
          </div>
        </section>

        {/* The angle: bigger deals, not more of them. */}
        <section className="mx-auto mt-20 max-w-5xl" aria-labelledby="upmarket-heading">
          <div className="grid gap-10 rounded-2xl border border-[var(--color-ink-200)] bg-white p-6 sm:p-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
            <div>
              <p className="gg-eyebrow gg-eyebrow--strong">Why up-market</p>
              <h2 id="upmarket-heading" className="gg-display mt-3 text-[1.9rem] font-light leading-tight tracking-tight sm:text-4xl">
                You don&apos;t need more leads. You need bigger ones.
              </h2>
              <div className="gg-body gg-body-lg mt-6 space-y-4">
                <p>
                  You built a $10M business one deal at a time. More showings, more weekends, more of you. The problem is
                  that the next $10M can&apos;t come from doing twice as many deals. It has to come from bigger ones.
                </p>
                <p>
                  But moving up-market isn&apos;t about wanting it. Luxury sellers look you up before they ever call. Your
                  website, your marketing and the leads you buy all tell them what price point you work at. If that
                  signal says $500K, the $3M listing goes to the agent whose brand already looks like $3M.
                </p>
                <p>
                  What you need is a brand and lead flow built for the price point you want, not the one you&apos;re at.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <p className={`${INTER} text-xs font-semibold uppercase tracking-[0.16em] !text-[var(--gg-text-muted)]`}>
                Same $10M, twice the price point
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {PRICE_POINTS.map((p, i) => (
                  <div
                    key={p.price}
                    className={`rounded-2xl border p-5 ${
                      i === 1 ? 'border-[var(--color-off-black)] bg-[var(--color-off-black)]' : 'border-[var(--color-ink-200)] bg-[var(--surface-base)]'
                    }`}
                  >
                    <p className={`${INTER} text-xs font-semibold uppercase tracking-[0.14em] ${i === 1 ? '!text-white/70' : '!text-[var(--gg-text-muted)]'}`}>
                      At {p.price}
                    </p>
                    <p className={`gg-display mt-3 text-5xl font-light leading-none ${i === 1 ? '!text-white' : ''}`}>{p.closings}</p>
                    <p className={`${INTER} mt-2 text-xs ${i === 1 ? '!text-white/70' : '!text-[var(--gg-text-muted)]'}`}>{p.label}</p>
                  </div>
                ))}
              </div>
              <p className="gg-body mt-4 !text-sm">Half the closings. Half the showings, weekends, and files.</p>
              <button
                type="button"
                onClick={start}
                className={`mt-6 inline-flex min-h-[52px] items-center justify-center gap-2 self-start rounded-full border border-[var(--color-off-black)] px-7 ${INTER} text-sm font-semibold !text-[var(--color-off-black)] transition-colors hover:bg-[var(--color-off-black)] hover:!text-white`}
              >
                See where you stand <span aria-hidden>→</span>
              </button>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-5xl" aria-labelledby="stages-heading">
          <p id="stages-heading" className="gg-eyebrow text-center">
            The four stages we see agents in
          </p>
          <div className="mt-6">
            <RoadmapGraphic />
          </div>
        </section>
      </main>

      <div className="mt-10">
        <ClientLogosSlider />
      </div>

      <SystemClip className="mt-20" />

      <div className="mt-20">
        <QuizProof
          onStart={start}
          closing={{
            eyebrow: '60 seconds',
            title: 'Find the path to your first (or next) $5M listing',
            body: 'Answer eight quick questions and get a roadmap built for the price point you want, not the one you’re at.',
            ctaLabel: 'Start the quiz',
          }}
        />
      </div>

      <LeadQuiz open={open} onClose={close} variant="upmarket" />
    </div>
  )
}
