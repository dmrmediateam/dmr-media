'use client'

import { useRef, useState, type ReactNode } from 'react'
import { ChannelLandingHeader } from '@/components/landing/ChannelLandingPageContent'
import ProofSummary from '@/components/landing/ProofSummary'
import { useHideSiteChrome } from '../lead-quiz/useLandingChrome'

/** Andrew's pre-call video (1080p web encode of the captioned take) and its first frame as the poster. */
const VIDEO_SRC = '/videos/thank-you-cal-precall.mp4'
const VIDEO_POSTER = '/images/landing/thank-you-cal-precall-poster.jpg'

const INTER = '![font-family:var(--font-inter),ui-sans-serif,system-ui,sans-serif]'

const FAQ = [
  {
    question: 'Will this work in my market?',
    answer: "Yes. We've worked in large markets from New York City to San Francisco, all the way down to rural Wisconsin.",
  },
  {
    question: 'What will this cost?',
    answer:
      'Cost can vary a lot depending on your goals. We primarily focus on paid advertising for smaller agents, which means your total budget can sit around $1k a month.',
  },
  {
    question: 'What should I expect?',
    answer:
      'Expect to spend the full hour deep diving into your business and goals. You will need to know your business numbers for the call, including your volume, your leads, and the types of marketing you use.',
  },
  {
    question: 'Does my partner need to be on the call?',
    answer: 'Yes. If you have a partner, bring them to the call.',
  },
] as const

/** One step: a small "Step N" label and a title, then its content. */
function Step({ n, id, title, children }: { n: number; id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-[var(--color-ink-200)] py-12 md:py-16" aria-labelledby={`${id}-title`}>
      <p className="gg-eyebrow gg-eyebrow--strong">Step {n}</p>
      <h2 id={`${id}-title`} className="gg-display mt-2 text-[1.9rem] font-light leading-tight tracking-tight md:text-[2.4rem]">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

/** Click-to-play video with a plain play button; native controls once it starts. */
function PreCallVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const play = () => {
    const v = ref.current
    if (!v) return
    v.muted = false
    v.currentTime = 0
    void v.play()
  }
  return (
    <div className="relative overflow-hidden rounded-2xl bg-black">
      <video
        ref={ref}
        src={VIDEO_SRC}
        poster={VIDEO_POSTER}
        className="aspect-video w-full object-cover"
        playsInline
        preload="metadata"
        controls={playing}
        onPlay={() => setPlaying(true)}
        aria-label="Pre-call video from DMR Media"
      />
      {!playing ? (
        <button
          type="button"
          onClick={play}
          className="group absolute inset-0 flex items-center justify-center bg-black/30 transition-colors hover:bg-black/20"
          aria-label="Play the 1-minute video"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white transition-transform group-hover:scale-105 motion-reduce:transition-none">
            <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 text-[var(--color-off-black)]" fill="currentColor" aria-hidden>
              <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14Z" />
            </svg>
          </span>
        </button>
      ) : null}
    </div>
  )
}

/** Post-booking page: the call is booked but not confirmed until the lead watches, accepts the invite, and preps. */
export default function ThankYouCalPage() {
  useHideSiteChrome()

  return (
    <div className="google-general-landing min-h-screen bg-[var(--surface-base)] text-[var(--color-off-black)]">
      <ChannelLandingHeader
        applyLabel="Watch the video"
        onApply={() => document.getElementById('step-1')?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
      />

      <main>
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="pb-12 pt-32 text-center sm:pt-40 md:pb-16">
            <p
              className={`inline-flex items-center rounded-full border border-[var(--color-ink-200)] bg-white px-4 py-1.5 ${INTER} text-xs font-semibold !text-[var(--color-off-black)]`}
            >
              Complete these 4 steps to confirm your call
            </p>
            <h1 className="gg-display mt-5 text-[2.5rem] font-light leading-[1.05] tracking-tight sm:text-6xl">
              Wait, your call is <em className="italic">not yet confirmed</em>…
            </h1>
          </div>

          <Step n={1} id="step-1" title="Watch this 1-minute video">
            <PreCallVideo />
          </Step>

          <Step n={2} id="step-2" title="Confirm on your calendar">
            <p className="gg-body gg-body-lg">
              Open the calendar invite from Cal.com and click <strong className="font-semibold">Yes</strong>. Without
              confirmation, we may cancel your booking. Can&apos;t find it? Check your spam and promotions folders.
            </p>
          </Step>

          <Step n={3} id="step-3" title="Go through questions you may have">
            <div className="divide-y divide-[var(--color-ink-200)] border-y border-[var(--color-ink-200)]">
              {FAQ.map((item) => (
                <details key={item.question} className="group">
                  <summary
                    className={`flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-4 py-4 ${INTER} text-base font-medium !text-[var(--color-off-black)] outline-none marker:content-none focus-visible:ring-2 focus-visible:ring-[var(--color-off-black)]/20 [&::-webkit-details-marker]:hidden`}
                  >
                    <span className="text-pretty">{item.question}</span>
                    <span className="text-xl leading-none transition-transform duration-300 group-open:rotate-45" aria-hidden>
                      +
                    </span>
                  </summary>
                  <p className="gg-body pb-5 pr-8">{item.answer}</p>
                </details>
              ))}
            </div>
          </Step>

          <Step n={4} id="step-4" title="Look at our case studies">
            <p className="gg-body gg-body-lg">Real clients, real numbers. Here&apos;s what we build and what it produces.</p>
            <div className="mt-10">
              <ProofSummary inline />
            </div>
          </Step>
        </div>
      </main>

      <footer className="mx-auto max-w-3xl border-t border-[var(--color-ink-200)] px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-serif text-sm tracking-[0.2em] text-[var(--color-off-black)]">DMR MEDIA</p>
          <p className="gg-eyebrow !text-xs">Distinguished Marketing for Real Estate</p>
        </div>
      </footer>
    </div>
  )
}
