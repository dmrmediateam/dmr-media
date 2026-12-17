'use client'

import Image from 'next/image'
import Link from 'next/link'
import CoreServicePageLayout, { type CoreServicePageConfig } from '@/components/service/CoreServicePageLayout'
import { SeoReveal } from '@/app/seo-optimization/SeoReveal'
import {
  aiScreenshots,
  aiSeoDeliverables,
  dmrVsAlternatives,
  FAQ_ITEMS,
  frameworkPillars,
  processPhases,
  serviceStats,
  stakesThree,
} from './ai-seo-data'

const inlineLink = 'underline underline-offset-2 hover:opacity-70'

function EaganAiCaseStudy() {
  return (
    <section className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-white py-[var(--seo-section-y)]" id="case-study">
      <div className="container-max">
        <SeoReveal>
          <div className="max-w-3xl">
            <p className="font-serif text-[11px] uppercase tracking-[0.22em] text-[var(--color-ink-400)]">Case study</p>
            <h2 className="mt-3 font-serif text-3xl font-light tracking-tight text-[var(--color-off-black)] md:text-4xl">
              #1 Realtor in Dolphin Cay on Google AI, ChatGPT and Perplexity in three months
            </h2>
            <div className="mt-5 h-[2px] w-14 bg-gradient-to-r from-[var(--color-off-black)] via-[var(--color-off-black)]/55 to-transparent sm:w-20" aria-hidden />
            <div className="mt-8 space-y-5 font-serif text-base leading-relaxed text-[var(--color-ink-300)]">
              <p className="font-serif">
                Debi Eagan sells luxury and retirement condos in St. Petersburg, Florida. When we started at the end of 2025, AI
                tools didn&apos;t put her name forward for her own community.
              </p>
              <p className="font-serif">
                We ran a citation and listicle strategy: at least 100 citations a month, plus outreach to the &ldquo;best
                agent&rdquo; lists AI tools draw from. We also wrote answer-first posts for Florida condo buyers, like the{' '}
                <a
                  href="https://www.eaganluxury.com/blog/fcca-rating-florida-condo-buyers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={inlineLink}
                >
                  FCCA rating guide
                </a>
                .
              </p>
              <p className="font-serif">Within three months:</p>
            </div>
            <ul className="mt-6 space-y-3 border-l-2 border-[var(--color-off-black)]/15 pl-5 font-serif text-[var(--color-off-black)]">
              <li>Google&apos;s AI Overview, ChatGPT and Perplexity all named Debi the best realtor in Dolphin Cay.</li>
              <li>Gemini named Eagan Luxury first for &ldquo;Real Estate Agents in St. Petersburg, FL&rdquo; (Semrush AI tracking).</li>
              <li>Gemini and ChatGPT return Eagan Luxury as the top result for &ldquo;best condo agent St. Petersburg.&rdquo;</li>
            </ul>
          </div>
        </SeoReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {aiScreenshots.map((shot, i) => {
            const img = (
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width}
                height={shot.height}
                className="h-auto w-full"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            )
            return (
              <SeoReveal key={shot.src} delay={(i % 2) * 0.06}>
                <figure className="overflow-hidden rounded-2xl border border-[var(--color-ink-200)] bg-[var(--surface-base)]">
                  {'link' in shot ? (
                    <a href={shot.link} target="_blank" rel="noopener noreferrer">
                      {img}
                    </a>
                  ) : (
                    img
                  )}
                  <figcaption className="border-t border-[var(--color-ink-200)] px-4 py-3 font-serif text-xs text-[var(--color-ink-400)]">
                    {'link' in shot ? (
                      <a href={shot.link} target="_blank" rel="noopener noreferrer" className={inlineLink}>
                        {shot.caption}
                      </a>
                    ) : (
                      shot.caption
                    )}
                  </figcaption>
                </figure>
              </SeoReveal>
            )
          })}
        </div>

        <SeoReveal>
          <div className="mt-12 max-w-3xl space-y-5 font-serif text-base leading-relaxed text-[var(--color-ink-300)]">
            <p className="font-serif">
              It turned into business. AI search brought in{' '}
              <strong className="font-normal text-[var(--color-off-black)]">2 out-of-market buyers who signed contracts with Debi</strong>.
              Debi sold <strong className="font-normal text-[var(--color-off-black)]">10 of the 14 Dolphin Cay condos</strong> that
              sold in 2026, at 55% more per square foot than other agents. Together with her website and Google Ads, Eagan Luxury
              added <strong className="font-normal text-[var(--color-off-black)]">$10.47M in Volume, a 40% increase</strong>.
            </p>
            <Link
              href="/case-study/eagan-luxury-real-estate"
              className="inline-block font-serif text-[11px] uppercase tracking-[0.18em] text-[var(--color-off-black)] underline underline-offset-4 hover:opacity-70"
            >
              Read the full Eagan Luxury case study →
            </Link>
          </div>
        </SeoReveal>
      </div>
    </section>
  )
}

const config: CoreServicePageConfig = {
  formName: 'ai-seo-optimization-apply',
  ctaLabel: 'Get my free AI visibility check',
  ctaFinePrint:
    'We run "best agent in [your market]" prompts through ChatGPT, Gemini, Perplexity and Google AI, then show you who gets named and why.',
  hero: {
    id: 'ai-seo-hero-title',
    title: 'AI SEO for Real Estate Agents: Get Named in AI Overviews and ChatGPT',
    subhead:
      "Ask Google's AI Overview, ChatGPT or Perplexity who the best realtor in Dolphin Cay is. All three say Debi Eagan. It took us three months. That's AI SEO for real estate: getting you cited and named when buyers ask AI who to hire.",
    image: {
      src: '/images/seo/eagan-google-ai-overview-dolphin-cay.webp',
      alt: 'Google AI Overview naming Debi Eagan of Eagan Luxury as the best realtor in Dolphin Cay, an AI SEO for real estate result by DMR Media',
      width: 2000,
      height: 1210,
      caption: 'Eagan Luxury in Google AI Overview, AI SEO by DMR Media',
    },
    floatingStats: [
      { value: '#1', label: 'Google AI, ChatGPT, Perplexity · Eagan' },
      { value: '3 months', label: 'To #1 in Dolphin Cay' },
    ],
  },
  stakes: {
    heading: 'Buyers are asking AI who to hire. Is it saying your name?',
    intro: "An AI answer doesn't show ten blue links. It names a few agents and moves on. Three reasons it names someone else.",
    cards: stakesThree,
  },
  scope: {
    heading: 'What our AI SEO services include',
    intro: "AI SEO is mostly about what the rest of the internet says about you. Here's how we change it.",
    items: aiSeoDeliverables,
  },
  caseStudy: <EaganAiCaseStudy />,
  proofTitle: 'More results from DMR clients',
  ctaBandHints: [
    "Find out what AI says about you right now. We'll run your market's top prompts and show you who's being named and which sources AI trusts.",
    "Two minutes to apply. We arrive with your AI visibility check done and a list of the citations you're missing.",
  ],
  howWeWork: {
    heading: 'We check what AI says about you every month.',
    body: 'AI answers change. We check them on a schedule, track which sources get cited, and go get you listed on those sources.',
    bullets: [
      "Clarity: a prompt-by-prompt report of where you're named",
      'Cadence: new citations and outreach every month',
      'Proof: screenshots and share links you can open yourself',
    ],
    tableTitle: 'DMR vs. typical AI SEO vendors',
    rows: dmrVsAlternatives,
  },
  framework: {
    heading: 'Three things decide whether AI names a real estate agent',
    intro: 'What AI tools look at before they name an agent.',
    pillars: frameworkPillars,
  },
  stats: { heading: 'What AI SEO did for Eagan Luxury', items: serviceStats },
  selfProof: {
    heading: 'We track AI answers for DMR too',
    body: (
      <p className="font-serif">
        People now type full questions into Google, like &ldquo;who does SEO for luxury real estate agents?&rdquo; and &ldquo;what
        are the best SEO companies for real estate?&rdquo; dmrmedia.org shows up at positions 1 to 7 for those in our own Search
        Console (Sep to Dec 2026). We run the same citation work on our own brand before we sell it.
      </p>
    ),
  },
  process: { heading: 'How our AI SEO for real estate works', phases: processPhases },
  related: {
    heading: 'AI SEO works best with a site that already ranks',
    body: (
      <>
        AI tools often pull from pages that already rank on Google. Pair this with our{' '}
        <Link href="/seo-optimization" className={inlineLink}>
          SEO for real estate
        </Link>{' '}
        for blogs and backlinks,{' '}
        <Link href="/google-ads-management" className={inlineLink}>
          Google Ads management
        </Link>{' '}
        for leads while it builds, and a{' '}
        <Link href="/real-estate-website-design" className={inlineLink}>
          website
        </Link>{' '}
        worth citing.
      </>
    ),
  },
  faq: { heading: 'AI SEO for real estate: your questions, answered', items: FAQ_ITEMS },
  finalCta: {
    heading: 'Find out if AI is sending buyers to you or to the agent down the street.',
    body:
      "Two minutes to apply. We'll run the prompts buyers use in your market across five AI tools, show you who gets named, and list the citations you're missing.",
  },
}

export default function AiSeoOptimizationPageContent() {
  return <CoreServicePageLayout config={config} />
}
