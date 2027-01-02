'use client'

/**
 * Shared layout for the SEO core service pages (`/seo-optimization`, `/ai-seo-optimization`).
 * Section order follows `/google-ads-management`: hero, logos, problem cards, scope grid,
 * case study, proof, CTA, how we work + comparison, examples, framework, CTA, stats,
 * "we do it ourselves", process, reviews, related services, FAQ, final CTA, sticky CTA.
 */

import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'framer-motion'
import { SeoReveal } from '@/app/seo-optimization/SeoReveal'
import SeoCaseStudiesHorizontalScroll from '@/components/SeoCaseStudiesHorizontalScroll'
import SeoWebsiteExamplesHorizontalScroll from '@/components/SeoWebsiteExamplesHorizontalScroll'
import ClientLogosSlider from '@/components/ClientLogosSlider'
import VideoTestimonials from '@/components/VideoTestimonials'
import ServiceStats from '@/components/service/ServiceStats'
import Testimonials from '@/components/Testimonials'
import { SeoLandingStickyPrimaryCta } from '@/components/SeoLandingHeroPrimaryCta'
import StartingAtPrice from '@/components/service/StartingAtPrice'

type Card = { readonly title: string; readonly subtitle: string; readonly body: string }
type Item = { readonly title: string; readonly body: string }
type Row = { readonly label: string; readonly dmr: string; readonly other: string }
type Phase = { readonly title: string; readonly description: string }
type Pillar = { readonly title: string; readonly body: string; readonly image: string; readonly imageAlt: string }
type Stat = { readonly value: string; readonly label: string; readonly description?: string }
type Proof = { readonly term: string; readonly result: string; readonly note: string }
type Faq = { readonly question: string; readonly answer: string }

export type CoreServicePageConfig = {
  formName: string
  ctaLabel: string
  /** Small print under hero and CTA-band buttons. */
  ctaFinePrint: string
  hero: {
    id: string
    title: ReactNode
    subhead: ReactNode
    image: { src: string; alt: string; width: number; height: number; caption: string }
    floatingStats: [{ value: string; label: string }, { value: string; label: string }]
  }
  stakes: { heading: string; intro: string; cards: readonly Card[] }
  scope: { heading: string; intro: string; items: readonly Item[] }
  caseStudy: ReactNode
  proofTitle: string
  ctaBandHints: [string, string]
  howWeWork: { heading: string; body: string; bullets: readonly string[]; tableTitle: string; rows: readonly Row[] }
  framework: { heading: string; intro: string; pillars: readonly Pillar[] }
  stats: { heading: string; items: readonly Stat[] }
  selfProof: { heading: string; body: ReactNode; items?: readonly Proof[] }
  process: { heading: string; phases: readonly Phase[] }
  related: { heading: string; body: ReactNode }
  faq: { heading: string; items: readonly Faq[] }
  finalCta: { heading: string; body: string }
}

const eyebrowClass = 'font-serif text-[11px] uppercase tracking-[0.22em] text-[var(--color-ink-400)]'
const h2Class = 'mt-3 font-serif text-3xl font-light tracking-tight text-[var(--color-off-black)] md:text-4xl'
const linkClass =
  'font-serif text-[11px] uppercase tracking-[0.18em] text-[var(--color-ink-400)] underline-offset-4 transition-colors hover:text-[var(--color-off-black)] hover:underline'

function SectionRule({ align = 'left' }: { align?: 'left' | 'center' }) {
  return (
    <div
      className={`mt-5 h-[2px] w-14 bg-gradient-to-r from-[var(--color-off-black)] via-[var(--color-off-black)]/55 to-transparent sm:w-20 ${align === 'center' ? 'mx-auto' : ''}`}
      aria-hidden
    />
  )
}

function ApplyCtaBand({
  hint,
  label,
  finePrint,
  onApply,
}: {
  hint: string
  label: string
  finePrint: string
  onApply: () => void
}) {
  return (
    <aside
      className="border-b border-[var(--color-ink-200)] bg-white py-10 shadow-[inset_0_1px_0_rgba(15,15,15,0.04)] md:py-14"
      aria-label={`${label} or book a call`}
    >
      <div className="container-max mx-auto flex max-w-xl flex-col items-center gap-4 px-4 text-center">
        <p className="font-serif text-[0.9375rem] leading-relaxed text-[var(--color-ink-400)]">{hint}</p>
        <button
          type="button"
          onClick={onApply}
          className="inline-flex min-h-[48px] w-full max-w-xs items-center justify-center rounded-full border border-[var(--color-off-black)]/18 bg-[var(--color-off-black)] px-8 font-serif text-[11px] uppercase tracking-[0.2em] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-off-black)]/90 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-off-black)]/25 focus-visible:ring-offset-2 focus-visible:ring-offset-white motion-reduce:transition-colors motion-reduce:hover:translate-y-0 sm:w-auto"
        >
          {label}
        </button>
        <Link href="/calendar" className={linkClass}>
          Or schedule a 15-minute call
        </Link>
        <p className="font-serif text-[11px] leading-snug text-[var(--color-ink-400)]/85">{finePrint}</p>
      </div>
    </aside>
  )
}

export default function CoreServicePageLayout({ config: c }: { config: CoreServicePageConfig }) {
  const reduceMotion = useReducedMotion()
  const openApplyModal = () =>
    window.dispatchEvent(new CustomEvent('openApplyModal', { detail: { formName: c.formName } }))

  return (
    <div className="min-h-screen bg-white [--seo-section-y:theme(spacing.20)] md:[--seo-section-y:theme(spacing.28)]">
      {/* Hero */}
      <section
        className="scroll-mt-6 overflow-hidden border-b border-[var(--color-ink-200)] bg-[var(--surface-base)] pt-28 sm:pt-32"
        id="top"
        aria-labelledby={c.hero.id}
      >
        <div className="container-max px-4 sm:px-6">
          <SeoReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className={eyebrowClass}>★★★★★ 5 stars on Trustpilot &amp; Google</p>
              <h1
                id={c.hero.id}
                className="mt-6 font-serif text-[clamp(2.5rem,6vw,4rem)] font-light leading-[1.06] tracking-tight text-[var(--color-off-black)]"
              >
                {c.hero.title}
              </h1>
              <p className="mx-auto mt-7 max-w-2xl font-serif text-base leading-relaxed text-[var(--color-ink-300)] sm:text-lg">
                {c.hero.subhead}
              </p>
              <div className="mt-9 flex flex-col items-center gap-4">
                <button
                  type="button"
                  onClick={openApplyModal}
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-[var(--color-off-black)]/18 bg-[var(--color-off-black)] px-10 font-serif text-[11px] uppercase tracking-[0.2em] text-white shadow-[0_6px_24px_-6px_rgba(15,15,15,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-off-black)]/90 hover:shadow-[0_10px_28px_-6px_rgba(15,15,15,0.4)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-off-black)]/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface-base)] motion-reduce:hover:translate-y-0"
                >
                  {c.ctaLabel}
                </button>
                <Link href="/calendar" className={linkClass}>
                  Or book a 15-minute strategy call
                </Link>
                <p className="max-w-md font-serif text-sm leading-relaxed text-[var(--color-ink-400)]">{c.ctaFinePrint}</p>
              </div>
            </div>
          </SeoReveal>

          <SeoReveal delay={0.12}>
            <div className="relative mx-auto mt-14 max-w-5xl sm:mt-16">
              <div
                className="pointer-events-none absolute -inset-x-16 -top-16 bottom-0 bg-[radial-gradient(ellipse_at_top,rgba(15,15,15,0.10),transparent_65%)]"
                aria-hidden
              />
              <figure className="relative overflow-hidden rounded-t-2xl border border-b-0 border-[var(--color-ink-200)] bg-white p-1.5 pb-0 shadow-[0_-12px_60px_-24px_rgba(15,15,15,0.3)] sm:p-2 sm:pb-0">
                <Image
                  src={c.hero.image.src}
                  alt={c.hero.image.alt}
                  width={c.hero.image.width}
                  height={c.hero.image.height}
                  priority
                  className="w-full rounded-t-2xl"
                  sizes="(max-width: 1024px) 100vw, 1024px"
                />
                <figcaption className="sr-only">{c.hero.image.caption}</figcaption>
              </figure>
              {c.hero.floatingStats.map((s, i) => (
                <p
                  key={s.label}
                  className={`absolute hidden rounded-2xl border border-[var(--color-ink-200)] bg-white/95 px-4 py-3 font-serif shadow-[0_12px_32px_-12px_rgba(15,15,15,0.25)] backdrop-blur-sm md:block ${
                    i === 0 ? '-left-2 top-6 lg:-left-10' : '-right-2 top-24 lg:-right-10'
                  }`}
                  aria-hidden
                >
                  <span className="block text-2xl font-light text-[var(--color-off-black)]">{s.value}</span>
                  <span className="mt-0.5 block text-[10px] uppercase tracking-[0.18em] text-[var(--color-ink-400)]">
                    {s.label}
                  </span>
                </p>
              ))}
            </div>
          </SeoReveal>
        </div>
      </section>

      <section id="after-hero" className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-white" aria-label="Client logos">
        <ClientLogosSlider />
      </section>

      {/* Problem */}
      <section className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-white py-[var(--seo-section-y)]" id="stakes">
        <div className="container-max">
          <SeoReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className={eyebrowClass}>The problem</p>
              <h2 className={`${h2Class} leading-tight`}>{c.stakes.heading}</h2>
              <SectionRule align="center" />
              <p className="mt-8 font-serif text-base leading-relaxed text-[var(--color-ink-300)]">{c.stakes.intro}</p>
            </div>
          </SeoReveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
            {c.stakes.cards.map((s, i) => (
              <SeoReveal key={s.title} delay={i * 0.06} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-[var(--color-ink-200)] bg-[var(--surface-base)] p-6 shadow-[0_1px_0_rgba(15,15,15,0.04)]">
                  <p className="font-serif text-[10px] uppercase tracking-[0.2em] text-[var(--color-ink-400)]">{s.title}</p>
                  <h3 className="mt-2 font-serif text-xl font-light text-[var(--color-off-black)]">{s.subtitle}</h3>
                  <p className="mt-4 font-serif text-sm leading-relaxed text-[var(--color-ink-300)]">{s.body}</p>
                </article>
              </SeoReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Scope of work */}
      <section className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-[var(--surface-base)] py-[var(--seo-section-y)]" id="whats-included">
        <div className="container-max">
          <SeoReveal>
            <p className={eyebrowClass}>Scope of work</p>
            <h2 className={`${h2Class} max-w-3xl`}>{c.scope.heading}</h2>
            <SectionRule />
            <p className="mt-8 max-w-2xl font-serif text-base leading-relaxed text-[var(--color-ink-300)]">{c.scope.intro}</p>
          </SeoReveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.scope.items.map((item, i) => (
              <SeoReveal key={item.title} delay={(i % 4) * 0.05} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-[var(--color-ink-200)] bg-white p-6 shadow-[0_1px_0_rgba(15,15,15,0.04)]">
                  <p className="font-serif text-xs uppercase tracking-[0.18em] text-[var(--color-ink-400)]">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-3 font-serif text-lg font-light leading-snug text-[var(--color-off-black)]">{item.title}</h3>
                  <p className="mt-3 font-serif text-sm leading-relaxed text-[var(--color-ink-300)]">{item.body}</p>
                </article>
              </SeoReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Case study (page-specific) */}
      {c.caseStudy}

      <div id="proof" className="scroll-mt-24">
        <SeoCaseStudiesHorizontalScroll
          eyebrow="Client results"
          title={c.proofTitle}
          ariaLabel="SEO case studies"
        />
        <VideoTestimonials />
      </div>

      <ApplyCtaBand hint={c.ctaBandHints[0]} label={c.ctaLabel} finePrint={c.ctaFinePrint} onApply={openApplyModal} />

      {/* How we work */}
      <section className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-[var(--surface-base)] py-[var(--seo-section-y)]" id="guide">
        <div className="container-max grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <SeoReveal className="min-w-0">
            <div>
              <p className={eyebrowClass}>How we work</p>
              <h2 className={h2Class}>{c.howWeWork.heading}</h2>
              <SectionRule />
              <p className="mt-8 font-serif text-base leading-relaxed text-[var(--color-ink-300)]">{c.howWeWork.body}</p>
              <ul className="mt-8 space-y-4 border-l-2 border-[var(--color-off-black)]/15 pl-5">
                {c.howWeWork.bullets.map((line) => (
                  <li key={line} className="font-serif text-[var(--color-off-black)]">
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </SeoReveal>
          <SeoReveal delay={0.08} className="min-w-0">
            <div className="rounded-2xl border border-[var(--color-ink-200)] bg-white p-6 shadow-[0_12px_40px_-12px_rgba(15,15,15,0.12)] sm:p-8">
              <p className="text-center font-serif text-[10px] uppercase tracking-[0.2em] text-[var(--color-ink-400)]">
                {c.howWeWork.tableTitle}
              </p>
              <div className="mt-6 overflow-x-auto rounded-xl">
                <table className="w-full min-w-[520px] text-left font-serif text-sm">
                  <thead>
                    <tr className="border-b border-[var(--color-ink-200)] bg-[var(--surface-base)]/80">
                      <th className="px-3 py-3 pr-4 text-xs font-normal uppercase tracking-[0.12em] text-[var(--color-ink-400)]">Dimension</th>
                      <th className="px-3 py-3 pr-4 text-xs font-normal uppercase tracking-[0.12em] text-[var(--color-off-black)]">DMR</th>
                      <th className="px-3 py-3 text-xs font-normal uppercase tracking-[0.12em] text-[var(--color-ink-400)]">Others</th>
                    </tr>
                  </thead>
                  <tbody className="text-[var(--color-ink-300)]">
                    {c.howWeWork.rows.map((row) => (
                      <tr key={row.label} className="border-b border-[var(--color-ink-200)] last:border-0">
                        <th scope="row" className="px-3 py-3 align-top text-xs uppercase tracking-[0.14em] text-[var(--color-ink-400)]">
                          {row.label}
                        </th>
                        <td className="px-3 py-3 align-top text-[var(--color-off-black)]">{row.dmr}</td>
                        <td className="px-3 py-3 align-top">{row.other}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </SeoReveal>
        </div>
      </section>

      <SeoWebsiteExamplesHorizontalScroll />

      {/* Framework */}
      <section className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-white py-[var(--seo-section-y)]" id="framework">
        <div className="container-max">
          <SeoReveal>
            <p className={eyebrowClass}>The framework</p>
            <h2 className={`${h2Class} max-w-3xl`}>{c.framework.heading}</h2>
            <SectionRule />
            <p className="mt-6 max-w-2xl font-serif text-sm leading-relaxed text-[var(--color-ink-300)]">{c.framework.intro}</p>
          </SeoReveal>
          <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
            {c.framework.pillars.map((p, i) => (
              <SeoReveal key={p.title} delay={i * 0.07}>
                <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-ink-200)] bg-[var(--surface-base)] shadow-[0_1px_0_rgba(15,15,15,0.04)]">
                  <div className="relative aspect-[4/3] w-full border-b border-[var(--color-ink-200)] bg-white">
                    <Image src={p.image} alt={p.imageAlt} fill className="object-contain object-center p-3" sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-xl font-light text-[var(--color-off-black)]">{p.title}</h3>
                    <p className="mt-3 font-serif text-sm leading-relaxed text-[var(--color-ink-300)]">{p.body}</p>
                  </div>
                </article>
              </SeoReveal>
            ))}
          </div>
        </div>
      </section>

      <ApplyCtaBand hint={c.ctaBandHints[1]} label={c.ctaLabel} finePrint={c.ctaFinePrint} onApply={openApplyModal} />

      <section className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-white py-[var(--seo-section-y)]" id="stats">
        <div className="container-max">
          <ServiceStats embedded heading={c.stats.heading} stats={[...c.stats.items]} />
        </div>
      </section>

      {/* We do it ourselves */}
      <section className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-[var(--surface-base)] py-[var(--seo-section-y)]" id="dmr-proof">
        <div className="container-max">
          <SeoReveal>
            <p className={eyebrowClass}>We do it ourselves</p>
            <h2 className={`${h2Class} max-w-3xl`}>{c.selfProof.heading}</h2>
            <SectionRule />
            <div className="mt-6 max-w-2xl font-serif text-sm leading-relaxed text-[var(--color-ink-300)]">{c.selfProof.body}</div>
          </SeoReveal>
          {c.selfProof.items ? (
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {c.selfProof.items.map((item) => (
                <article key={item.term} className="rounded-2xl border border-[var(--color-ink-200)] bg-white p-6">
                  <p className="font-serif text-[10px] uppercase tracking-[0.2em] text-[var(--color-ink-400)]">{item.term}</p>
                  <p className="mt-3 font-serif text-2xl font-light text-[var(--color-off-black)]">{item.result}</p>
                  <p className="mt-3 font-serif text-sm leading-relaxed text-[var(--color-ink-300)]">{item.note}</p>
                </article>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* Process */}
      <section className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-white py-[var(--seo-section-y)]" id="process">
        <div className="container-max">
          <SeoReveal>
            <p className={eyebrowClass}>Process</p>
            <h2 className={h2Class}>{c.process.heading}</h2>
            <SectionRule />
          </SeoReveal>
          <div className="relative mt-12 md:pl-3">
            <div
              className="absolute bottom-0 left-[15px] top-2 hidden w-px bg-gradient-to-b from-[var(--color-ink-200)] via-[var(--color-ink-200)] to-transparent md:block"
              aria-hidden
            />
            <div className="grid gap-0 md:grid-cols-2 md:gap-x-12 md:gap-y-4">
              {c.process.phases.map((phase, idx) => (
                <SeoReveal key={phase.title} delay={(idx % 2) * 0.06}>
                  <article className="relative border-t border-[var(--color-ink-200)] py-8 pl-0 md:border-t-0 md:py-6 md:pl-10">
                    <span
                      className="absolute left-0 top-10 hidden h-2.5 w-2.5 rounded-full border-2 border-[var(--color-off-black)] bg-white md:block"
                      aria-hidden
                    />
                    <p className="font-serif text-xs uppercase tracking-[0.2em] text-[var(--color-ink-400)]">Step {idx + 1}</p>
                    <h3 className="mt-2 font-serif text-xl font-light text-[var(--color-off-black)]">{phase.title}</h3>
                    <p className="mt-3 font-serif text-sm leading-relaxed text-[var(--color-ink-300)]">{phase.description}</p>
                  </article>
                </SeoReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="scroll-mt-24 border-y border-[var(--color-ink-200)] bg-[var(--surface-base)]" id="reviews">
        <div className="container-max py-10 md:py-12">
          <SeoReveal>
            <p className={eyebrowClass}>Social proof</p>
            <h2 className="mt-3 font-serif text-3xl font-light text-[var(--color-off-black)] md:text-4xl">What clients say</h2>
          </SeoReveal>
        </div>
        <Testimonials omitHeading showStarRating />
      </section>

      {/* Related services */}
      <section className="border-b border-[var(--color-ink-200)] bg-[var(--surface-base)] py-[var(--seo-section-y)]">
        <div className="container-max max-w-3xl">
          <SeoReveal>
            <div className="rounded-2xl border border-[var(--color-ink-200)] bg-white p-6 shadow-[0_1px_0_rgba(15,15,15,0.04)] md:p-10">
              <p className={eyebrowClass}>Related services</p>
              <h2 className="mt-3 font-serif text-2xl font-light text-[var(--color-off-black)] md:text-3xl">{c.related.heading}</h2>
              <p className="mt-5 font-serif text-[15px] leading-[1.85] text-[var(--color-ink-300)]">{c.related.body}</p>
            </div>
          </SeoReveal>
        </div>
      </section>

      {/* FAQ (mirrors the FAQPage JSON-LD in page.tsx) */}
      <section className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-white py-[var(--seo-section-y)]" id="faq">
        <div className="container-max max-w-3xl">
          <SeoReveal>
            <p className={eyebrowClass}>Due diligence</p>
            <h2 className={h2Class}>{c.faq.heading}</h2>
            <SectionRule />
          </SeoReveal>
          <div className="mt-10 divide-y divide-[var(--color-ink-200)] rounded-2xl border border-[var(--color-ink-200)] bg-[var(--surface-base)]/40 px-1 md:px-2">
            {c.faq.items.map((item) => (
              <details key={item.question} className="group border-0 px-3 py-1 transition-colors [&[open]]:bg-white/90 md:px-4">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-xl py-4 pr-1 font-serif text-lg font-light text-[var(--color-off-black)] outline-none marker:content-none [&::-webkit-details-marker]:hidden hover:bg-white/60 focus-visible:ring-2 focus-visible:ring-[var(--color-off-black)]/20">
                  <span className="text-pretty">{item.question}</span>
                  <span
                    className="mt-1.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--color-ink-200)] bg-white text-[10px] text-[var(--color-ink-400)] transition-transform duration-300 group-open:rotate-180"
                    aria-hidden
                  >
                    ▼
                  </span>
                </summary>
                <div className="pb-5 pl-0.5 pr-2 pt-3 font-serif text-sm leading-relaxed text-[var(--color-ink-300)]">{item.answer}</div>
              </details>
            ))}
          </div>
        </div>
        <StartingAtPrice />
      </section>

      {/* Final CTA */}
      <section id="apply-cta" className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-[var(--surface-base)] py-[var(--seo-section-y)]">
        <div className="container-max mx-auto max-w-2xl text-center">
          <SeoReveal>
            <p className={eyebrowClass}>Your next 90 days</p>
            <h2 className="mt-3 font-serif text-2xl font-light tracking-tight text-[var(--color-off-black)] sm:text-3xl md:text-4xl">
              {c.finalCta.heading}
            </h2>
            <SectionRule align="center" />
            <p className="mt-8 font-serif text-base leading-relaxed text-[var(--color-ink-300)]">{c.finalCta.body}</p>
          </SeoReveal>
          <div className="mt-10 flex flex-col items-center gap-4">
            <motion.button
              type="button"
              onClick={openApplyModal}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-[52px] w-full max-w-xs items-center justify-center rounded-full border border-[var(--color-off-black)]/18 bg-[var(--color-off-black)] px-10 font-serif text-[11px] uppercase tracking-[0.2em] text-white shadow-[0_6px_24px_-4px_rgba(15,15,15,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--color-off-black)]/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-off-black)]/30 focus-visible:ring-offset-2 motion-reduce:hover:translate-y-0 sm:w-auto"
            >
              {c.ctaLabel}
            </motion.button>
            <Link href="/calendar" className={linkClass}>
              Or book a 15-minute strategy call
            </Link>
          </div>
        </div>
      </section>
      <SeoLandingStickyPrimaryCta onApply={openApplyModal}>{c.ctaLabel}</SeoLandingStickyPrimaryCta>
    </div>
  )
}
