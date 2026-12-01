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

/** New Year clone of /landing/lead-quiz: same quiz popup and results pages, 2027 framing with a quiet gold accent. */
export default function Quiz2027Page() {
  useHideSiteChrome()
  const [open, setOpen] = useState(false)
  const start = useCallback(() => setOpen(true), [])
  const close = useCallback(() => setOpen(false), [])

  return (
    <div className="google-general-landing min-h-screen bg-[var(--surface-base)] text-[var(--color-off-black)]">
      <ChannelLandingHeader applyLabel="Take the quiz" onApply={start} />

      <main className="px-4 pt-28 sm:px-6 sm:pt-36">
        <section id="hero-form" className="mx-auto max-w-2xl scroll-mt-28 text-center" aria-labelledby="quiz-2027-title">
          <p
            className={`inline-flex items-center gap-2 rounded-full border border-[#b8923a]/40 px-4 py-1.5 ${INTER} text-[11px] font-semibold uppercase tracking-[0.2em] !text-[#8a6a1f]`}
          >
            <span aria-hidden>✦</span> 2027 Agent Success Quiz <span aria-hidden>✦</span>
          </p>
          <h1
            id="quiz-2027-title"
            className="gg-display mt-5 text-[2.4rem] font-light leading-[1.06] tracking-tight sm:text-5xl md:text-[3.5rem]"
          >
            Find how to add <em className="italic !text-[#a8822c]">$10M+</em> to your production in 2027
          </h1>
          <p className="gg-body gg-body-lg mx-auto mt-5 max-w-xl">
            60 seconds to find your next steps, and a plan to win 2027 built around your market and your numbers.
          </p>

          <button
            type="button"
            onClick={start}
            className={`mt-9 inline-flex min-h-[60px] w-full max-w-sm items-center justify-center gap-2 rounded-full bg-[var(--color-off-black)] px-10 ${INTER} text-base font-semibold !text-white shadow-[0_16px_40px_-16px_rgba(15,15,15,0.6)] [&_*]:![font-family:var(--font-inter),ui-sans-serif,system-ui,sans-serif] transition-transform hover:-translate-y-0.5 motion-reduce:transition-none sm:w-auto`}
          >
            Start the 2027 quiz <span aria-hidden className="!text-white">→</span>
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

        <section className="mx-auto mt-16 max-w-5xl" aria-labelledby="stages-heading">
          <p id="stages-heading" className="gg-eyebrow text-center">
            Which stage will you be in for 2027?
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
            eyebrow: '2027 Agent Success Quiz',
            title: 'Make 2027 your $10M+ year',
            body: 'Answer eight quick questions and get your 2027 roadmap, built around your stage, your market, and your answers.',
            ctaLabel: 'Start the 2027 quiz',
          }}
        />
      </div>

      <LeadQuiz open={open} onClose={close} />
    </div>
  )
}
