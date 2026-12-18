'use client'

import Link from 'next/link'
import { SeoReveal } from '@/app/seo-optimization/SeoReveal'
import { FeatureHeading, FeatureSection } from '@/components/landing/ShowcaseParts'
import { LandingFaq } from '@/components/landing/conversion/ConversionSections'
import MlsApplyButton from '@/components/mls/MlsApplyButton'
import MlsCoverageList, { type CoverageMls, type CoverageState } from '@/components/mls/MlsCoverageList'
import { COVERAGE_PULLED, HUB_CTA, HUB_STEPS, SERVICE_PATH } from './hub-data'

const PRIMARY_CTA =
  'inline-flex min-h-[52px] items-center justify-center rounded-full bg-[var(--color-off-black)] px-9 font-serif text-[11px] uppercase tracking-[0.2em] text-white shadow-[0_6px_24px_-6px_rgba(15,15,15,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-off-black)]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-off-black)]/25 focus-visible:ring-offset-2 motion-reduce:hover:translate-y-0'
const SECONDARY_LINK =
  'gg-eyebrow gg-eyebrow--strong inline-flex min-h-[44px] items-center border-b border-[var(--color-off-black)]/30 transition-colors hover:border-[var(--color-off-black)]'

type Props = {
  items: CoverageMls[]
  states: CoverageState[]
  mlsCount: number
  stateCount: number
  faqs: { question: string; answer: string }[]
}

/**
 * /mls-integrations hub: which MLSs we support, as a searchable directory that links to each MLS page,
 * plus how the MLS connection works. It links to no state page (those 301 here); states filter in place.
 * The IDX website service is sold on /services/agent-websites; this page points there and stays off
 * that page's topics (see the scope note in hub-data.ts).
 */
export default function MlsHubContent({ items, states, mlsCount, stateCount, faqs }: Props) {
  const otherRegions = states.filter((s) => !s.isState).length
  const facts = [
    { value: String(mlsCount), label: 'MLSs supported' },
    { value: String(stateCount), label: 'states, plus Washington DC' },
    ...(otherRegions > 0 ? [{ value: String(otherRegions), label: 'territories and countries outside the states' }] : []),
  ]

  return (
    <div className="google-general-landing bg-[var(--surface-base)] text-[var(--color-off-black)]">
      {/* Hero */}
      <section className="border-b border-[var(--color-ink-200)] bg-[var(--surface-base)] pb-14 pt-28 sm:pt-32 md:pb-20">
        <div className="container-max px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="gg-eyebrow">MLS integrations · Through IDX Broker</p>
            <h1 className="gg-display mt-5 text-[clamp(2.4rem,5.6vw,4rem)] font-light leading-[1.05] tracking-tight">
              Every MLS <em className="italic">We Support</em>
            </h1>
            <p className="gg-body gg-body-lg mx-auto mt-6 max-w-2xl">
              We connect MLS listings to our clients&apos; websites through IDX Broker. Below is every MLS on its
              coverage list, by state. Find yours, or tell us your market and we&apos;ll confirm it.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-7">
              <MlsApplyButton className={PRIMARY_CTA}>{HUB_CTA}</MlsApplyButton>
              <a href="#coverage" className={SECONDARY_LINK}>
                Find my MLS
              </a>
            </div>
          </div>

          <dl className="mx-auto mt-12 grid max-w-3xl gap-3 sm:grid-cols-3 sm:gap-4">
            {facts.map((f) => (
              <div key={f.label} className="rounded-2xl border border-[var(--color-ink-200)] bg-white p-5 text-center">
                <dd className="gg-display text-4xl font-light leading-none">{f.value}</dd>
                <dt className="gg-body mt-2 !text-sm !leading-snug">{f.label}</dt>
              </div>
            ))}
          </dl>
          <p className="gg-body mx-auto mt-5 max-w-2xl text-center !text-xs !text-[var(--gg-text-muted)]">
            Counts are from IDX Broker&apos;s public coverage list, pulled {COVERAGE_PULLED}.
          </p>
        </div>
      </section>

      {/* MLS coverage: searchable directory; each card links to that MLS's page */}
      <FeatureSection id="coverage">
        <FeatureHeading
          eyebrow="MLS coverage"
          title="Is your MLS on the list?"
          body={`Search all ${mlsCount} MLSs by name or acronym, or pick a state. Each one opens its own page.`}
        />
        <div className="mt-10 md:mt-12">
          <MlsCoverageList items={items} states={states}>
            <div className="flex flex-col items-start gap-4 rounded-2xl border border-dashed border-[var(--color-off-black)]/30 bg-[var(--surface-base)] p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="gg-body max-w-xl !text-[15px] !text-[var(--color-off-black)]">
                Don&apos;t see your MLS, or not sure which one you&apos;re in? Tell us your brokerage and market and
                we&apos;ll check it with IDX Broker.
              </p>
              <MlsApplyButton className={`${PRIMARY_CTA} shrink-0`}>{HUB_CTA}</MlsApplyButton>
            </div>
          </MlsCoverageList>
        </div>
      </FeatureSection>

      {/* How the MLS connection works */}
      <FeatureSection id="process" tone="base">
        <FeatureHeading
          eyebrow="Process"
          title="How we connect your MLS"
          body="Four steps from your MLS membership to live listings. Your broker and your MLS each have a part."
        />
        <ol className="mt-10 grid list-none gap-5 p-0 md:mt-12 md:grid-cols-2 lg:grid-cols-4">
          {HUB_STEPS.map((s, i) => (
            <SeoReveal key={s.title} delay={i * 0.06} className="h-full">
              <li className="h-full rounded-2xl border border-[var(--color-ink-200)] bg-white p-6">
                <p className="gg-eyebrow">Step {i + 1}</p>
                <h3 className="gg-display mt-2 text-xl font-light">{s.title}</h3>
                <p className="gg-body mt-2 !text-[15px] !leading-relaxed">{s.body}</p>
              </li>
            </SeoReveal>
          ))}
        </ol>
      </FeatureSection>

      {/* Hand-off to the service page, which owns the website pitch, examples, and pricing. */}
      <section className="border-b border-[var(--color-ink-200)] bg-white py-14 md:py-20" aria-labelledby="mls-service-link">
        <div className="container-max px-4 sm:px-6">
          <SeoReveal>
            <div className="mx-auto flex max-w-4xl flex-col items-start gap-6 rounded-2xl border border-[var(--color-off-black)] bg-white p-6 shadow-[0_24px_60px_-36px_rgba(15,15,15,0.45)] md:flex-row md:items-center md:justify-between md:p-8">
              <div>
                <p className="gg-eyebrow">The website itself</p>
                <h2 id="mls-service-link" className="gg-display mt-2 text-2xl font-light tracking-tight md:text-3xl">
                  What the site includes, examples, and pricing
                </h2>
                <p className="gg-body mt-3 max-w-xl !text-[15px]">
                  This page covers MLS support. For the website we build on top of your MLS feed, see our service page.
                </p>
              </div>
              <Link href={SERVICE_PATH} className={`${SECONDARY_LINK} shrink-0`}>
                IDX websites for realtors&nbsp;<span aria-hidden>→</span>
              </Link>
            </div>
          </SeoReveal>
        </div>
      </section>

      <LandingFaq items={faqs} />

      {/* Final CTA */}
      <section className="bg-[var(--surface-base)] py-20 md:py-28" aria-labelledby="mls-final-cta">
        <div className="container-max px-4 text-center sm:px-6">
          <SeoReveal>
            <p className="gg-eyebrow">Next step</p>
            <h2
              id="mls-final-cta"
              className="gg-display mx-auto mt-4 max-w-3xl text-[2.2rem] font-light leading-[1.08] tracking-tight sm:text-5xl md:text-6xl"
            >
              Tell us your MLS. <em className="italic">We&apos;ll confirm it.</em>
            </h2>
            <p className="gg-body gg-body-lg mx-auto mt-6 max-w-xl">
              Send us your MLS and market. We&apos;ll confirm the IDX requirements and reply with a plan, pricing, and
              timeline, usually the same day.
            </p>
            <div className="mt-9 flex justify-center">
              <MlsApplyButton className={PRIMARY_CTA}>{HUB_CTA}</MlsApplyButton>
            </div>
          </SeoReveal>
        </div>
      </section>
    </div>
  )
}
