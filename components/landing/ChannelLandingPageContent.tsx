'use client'

import { useEffect, type ReactNode } from 'react'
import Link from 'next/link'
import { SeoReveal } from '@/app/seo-optimization/SeoReveal'
import ClientLogosSlider from '@/components/ClientLogosSlider'
import GoogleGeneralReviewsScroll from '@/components/landing/GoogleGeneralReviewsScroll'
import GoogleGeneralCaseStudies from '@/components/landing/GoogleGeneralCaseStudies'
import GoogleGeneralHero from '@/components/landing/GoogleGeneralHero'
import LandingApplicationForm from '@/components/landing/LandingApplicationForm'
import ChannelLandingObjectionSection from '@/components/landing/ChannelLandingObjectionSection'
import ChannelLandingByTheNumbersSection from '@/components/landing/ChannelLandingByTheNumbersSection'
import ChannelLandingTimelineSection from '@/components/landing/ChannelLandingTimelineSection'
import LandingStickyCta from '@/components/landing/LandingStickyCta'
import type { ChannelLandingConfig } from '@/lib/landing/channel-landing-types'

const DMR_PHONE_DISPLAY = '+1 920-249-5210'
const DMR_PHONE_HREF = 'tel:+19202495210'

export function ChannelLandingHeader({ applyLabel = 'Apply', onApply }: { applyLabel?: string; onApply?: () => void }) {
  const scrollToForm = () => {
    document.getElementById('hero-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav className="site-nav site-nav--elevated" aria-label="Landing">
      <div className="site-nav__bar">
        <div className="site-nav__bar-inner">
          <div className="site-nav__row">
            <div className="site-nav__row-track">
              <span className="site-nav__logo">DMR</span>
              <div className="site-nav__actions gap-3 sm:gap-4 md:gap-5">
                <a href={DMR_PHONE_HREF} className="site-nav__phone hidden sm:inline">
                  {DMR_PHONE_DISPLAY}
                </a>
                <a
                  href={DMR_PHONE_HREF}
                  className="gg-nav-call inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-off-black)]/14 text-[var(--color-off-black)] sm:hidden"
                  aria-label={`Call DMR Media at ${DMR_PHONE_DISPLAY}`}
                >
                  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </a>
                <button type="button" className="site-nav__apply whitespace-nowrap" onClick={onApply ?? scrollToForm}>
                  {applyLabel}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

function SectionRule({ align = 'left' }: { align?: 'left' | 'center' }) {
  return (
    <div
      className={`mt-6 h-px w-full max-w-[4.5rem] bg-[var(--color-off-black)]/20 ${align === 'center' ? 'mx-auto' : ''}`}
      aria-hidden
    />
  )
}

type Props = {
  config: ChannelLandingConfig
  /** Optional page-specific section (e.g. design showcase) rendered after the client logos. */
  showcase?: ReactNode
  /** Optional custom hero that replaces the built-in hero layouts entirely. */
  hero?: ReactNode
  /** Replaces every section after the client logos (see ConversionLandingBody). */
  body?: ReactNode
  /** Visual rendered inside the conversion hero (e.g. a website mockup). */
  heroVisual?: ReactNode
  /** No landing header at the top of the page (used by /lp pages). */
  hideHeader?: boolean
  /** Keep the site's normal footer instead of the short landing footer (used by /lp pages). */
  siteFooter?: boolean
}

export default function ChannelLandingPageContent({
  config,
  showcase,
  hero,
  body,
  heroVisual,
  hideHeader = false,
  siteFooter = false,
}: Props) {
  const {
    formName,
    formConfig,
    headerApplyLabel,
    clientLogosRepeat,
    heroTitleSegments,
    heroTitle,
    heroTitleEmphasis,
    heroIntro,
    heroIntroSegments,
    heroIntroParagraphs,
    marketingCoreHeading,
    marketingCorePillars,
    partnerStatsEyebrow,
    partnerStats,
    caseStudies,
    faqItems,
    objectionSection,
    timelineSection,
    byTheNumbersSection,
    reviewsSection,
    caseStudiesSection,
    heroLayout,
  } = config

  useEffect(() => {
    const nav = document.querySelector('nav[data-site-nav]') as HTMLElement | null
    const footer = document.querySelector('footer[data-site-footer]') as HTMLElement | null
    if (nav) nav.style.display = 'none'
    if (footer && !siteFooter) footer.style.display = 'none'
    return () => {
      if (nav) nav.style.display = ''
      if (footer && !siteFooter) footer.style.display = ''
    }
  }, [siteFooter])

  return (
    <div className="google-general-landing min-h-screen bg-[var(--surface-base)] text-[var(--color-off-black)]">
      {hideHeader ? null : <ChannelLandingHeader applyLabel={headerApplyLabel} />}

      {hero ? (
        hero
      ) : heroLayout === 'conversion' ? (
        <GoogleGeneralHero config={config} visual={heroVisual} compactTop={hideHeader} />
      ) : (
        <section
          id="top"
          className="scroll-mt-6 border-b border-[var(--color-ink-200)]"
          aria-labelledby="channel-landing-hero-title"
        >
          <div className="container-max px-4 pb-16 pt-24 sm:px-6 sm:pb-20 sm:pt-28 lg:pb-24">
            <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-stretch lg:gap-16 xl:gap-20">
              <div className="gg-hero-copy max-w-xl lg:max-w-none lg:flex lg:flex-col lg:justify-center lg:py-1">
                <p className="gg-hero-badge inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="gg-hero-badge-stars tracking-[0.06em]" aria-hidden>
                    ★★★★★
                  </span>
                  <span>5 stars on Trustpilot &amp; Google</span>
                </p>

                <h1
                  id="channel-landing-hero-title"
                  className="gg-display gg-hero-title font-light tracking-tight"
                >
                  {heroTitleSegments ? (
                    heroTitleSegments.map((segment, i) =>
                      segment.italic ? (
                        <em key={i} className="italic">
                          {segment.text}
                        </em>
                      ) : (
                        <span key={i}>{segment.text}</span>
                      )
                    )
                  ) : heroTitle ? (
                    heroTitle
                  ) : (
                    <>
                      The Last Real Estate Marketing <em className="italic">{heroTitleEmphasis}</em> You&apos;ll Ever
                      Need.
                    </>
                  )}
                </h1>

                <div className="gg-hero-rule">
                  <SectionRule />
                </div>

                {heroIntroParagraphs ? (
                  <div className="gg-body gg-hero-intro space-y-4">
                    {heroIntroParagraphs.map((paragraph, pi) => (
                      <p key={pi}>
                        {paragraph.map((segment, i) =>
                          segment.italic ? (
                            <em key={i} className="italic">
                              {segment.text}
                            </em>
                          ) : (
                            <span key={i}>{segment.text}</span>
                          )
                        )}
                      </p>
                    ))}
                  </div>
                ) : heroIntroSegments ? (
                  <p className="gg-body gg-hero-intro">
                    {heroIntroSegments.map((segment, i) =>
                      segment.italic ? (
                        <em key={i} className="italic">
                          {segment.text}
                        </em>
                      ) : (
                        <span key={i}>{segment.text}</span>
                      )
                    )}
                  </p>
                ) : (
                  <p className="gg-body gg-hero-intro">{heroIntro}</p>
                )}

                <div
                  className="gg-hero-partners border-t border-[var(--color-ink-200)]"
                  aria-labelledby="partner-results-heading"
                >
                  <p className="gg-eyebrow">{partnerStatsEyebrow ?? 'Our partners have'}</p>
                  <h2 id="partner-results-heading" className="sr-only">
                    Partner results
                  </h2>
                  <ul className="gg-hero-stats list-none p-0">
                    {partnerStats.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span
                          className="gg-hero-stat-bullet shrink-0 rounded-full bg-[var(--color-off-black)]"
                          aria-hidden
                        />
                        <p className="gg-hero-stat">{item}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <LandingApplicationForm formName={formName} formConfig={formConfig} />
            </div>
          </div>
        </section>
      )}

      <section id="client-logos" className="scroll-mt-24" aria-label="Client logos">
        <ClientLogosSlider repeatCount={clientLogosRepeat} />
      </section>

      {body ?? (
        <>
          {showcase ?? null}

          {objectionSection ? <ChannelLandingObjectionSection section={objectionSection} /> : null}

          {byTheNumbersSection ? <ChannelLandingByTheNumbersSection section={byTheNumbersSection} /> : null}

          {timelineSection ? (
            <ChannelLandingTimelineSection section={timelineSection} />
          ) : null}

          <GoogleGeneralReviewsScroll
            eyebrow={reviewsSection?.eyebrow}
            title={reviewsSection?.title}
          />

          <section
            id="marketing-core"
            className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-[var(--surface-base)] py-20 md:py-28"
            aria-labelledby="marketing-core-heading"
          >
            <div className="container-max px-4 sm:px-6">
              <SeoReveal>
                <h2
                  id="marketing-core-heading"
                  className="gg-display max-w-2xl text-3xl font-light tracking-tight md:text-4xl lg:text-[2.75rem]"
                >
                  {marketingCoreHeading}
                </h2>
                <SectionRule />
              </SeoReveal>

              <ol className="mt-14 space-y-0">
                {marketingCorePillars.map((pillar, i) => (
                  <SeoReveal key={pillar.number} delay={i * 0.07}>
                    <li className="list-none border-t border-[var(--color-ink-200)] py-10 first:border-t-0 first:pt-0 md:py-12">
                      <article className="grid gap-6 md:grid-cols-[4.5rem_minmax(0,1fr)] md:gap-10 lg:gap-14">
                        <p
                          className="font-serif text-4xl font-light tabular-nums text-[var(--color-ink-200)] md:text-5xl"
                          aria-hidden
                        >
                          {pillar.number}
                        </p>
                        <div>
                          <h3 className="gg-display text-2xl font-light md:text-[1.75rem]">{pillar.title}</h3>
                          <p className="gg-body gg-body-lg mt-4 max-w-2xl">{pillar.body}</p>
                        </div>
                      </article>
                    </li>
                  </SeoReveal>
                ))}
              </ol>
            </div>
          </section>

          <GoogleGeneralCaseStudies
            studies={[...caseStudies]}
            eyebrow={caseStudiesSection?.eyebrow}
            title={caseStudiesSection?.title}
          />

          <section
            id="faq"
            className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-[var(--surface-base)] py-20 md:py-28"
          >
            <div className="container-max max-w-3xl px-4 sm:px-6">
              <SeoReveal>
                <p className="gg-eyebrow">FAQ</p>
                <h2 className="gg-display mt-3 text-3xl font-light tracking-tight md:text-4xl">
                  Questions, answered plainly
                </h2>
                <SectionRule />
              </SeoReveal>

              <div className="mt-12 divide-y divide-[var(--color-ink-200)]">
                {faqItems.map((item) => (
                  <details key={item.question} className="group py-1">
                    <summary className="gg-display flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-lg font-light outline-none marker:content-none [&::-webkit-details-marker]:hidden">
                      <span className="text-pretty">{item.question}</span>
                      <span
                        className="gg-eyebrow mt-1.5 shrink-0 !text-base !tracking-normal transition-transform duration-300 group-open:rotate-45"
                        aria-hidden
                      >
                        +
                      </span>
                    </summary>
                    <p className="gg-body gg-body-sm pb-6">{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {siteFooter ? null : (
        <footer className="border-t border-[var(--color-ink-200)] bg-white pb-32 pt-10 lg:pb-10">
          <div className="container-max flex flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6">
            <p className="font-serif text-sm tracking-[0.2em] text-[var(--color-off-black)]">DMR MEDIA</p>
            <p className="gg-eyebrow !text-xs">Distinguished Marketing for Real Estate</p>
          </div>
        </footer>
      )}

      <LandingStickyCta
        label={headerApplyLabel ?? 'Apply now'}
        hint={formConfig?.footnote}
        hideOverSelector={siteFooter ? 'footer[data-site-footer]' : undefined}
      />
    </div>
  )
}
