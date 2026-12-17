'use client'

import Image from 'next/image'
import Link from 'next/link'
import CoreServicePageLayout, { type CoreServicePageConfig } from '@/components/service/CoreServicePageLayout'
import { aiScreenshots } from '@/app/ai-seo-optimization/ai-seo-data'
import { SeoReveal } from './SeoReveal'
import {
  dmrBlogProof,
  dmrVsAlternatives,
  eaganBlogPosts,
  eaganBlogResults,
  FAQ_ITEMS,
  frameworkPillars,
  processPhases,
  seoDeliverables,
  serviceStats,
  stakesThree,
} from './seo-data'

const inlineLink = 'underline underline-offset-2 hover:opacity-70'

function EaganBlogCaseStudy() {
  return (
    <section className="scroll-mt-24 border-b border-[var(--color-ink-200)] bg-white py-[var(--seo-section-y)]" id="case-study">
      <div className="container-max max-w-4xl">
        <SeoReveal>
          <p className="font-serif text-[11px] uppercase tracking-[0.22em] text-[var(--color-ink-400)]">Case study</p>
          <h2 className="mt-3 font-serif text-3xl font-light tracking-tight text-[var(--color-off-black)] md:text-4xl">
            How a St. Pete condo agent got 263,198 Google impressions and the #1 spot in AI answers
          </h2>
          <div className="mt-5 h-[2px] w-14 bg-gradient-to-r from-[var(--color-off-black)] via-[var(--color-off-black)]/55 to-transparent sm:w-20" aria-hidden />
          <div className="mt-8 space-y-5 font-serif text-base leading-relaxed text-[var(--color-ink-300)]">
            <p className="font-serif">
              Before DMR, Debi Eagan and Bill Breaden had four separate websites, and none of them brought in clients. We merged
              them into eaganluxury.com in December 2025. Then we started writing.
            </p>
            <p className="font-serif">
              We didn&apos;t write &ldquo;5 tips for first-time buyers.&rdquo; We wrote about the places and problems St.
              Petersburg buyers actually search for: the Green Parrots, Banyan Tree, CDD fees, the most expensive neighborhoods in
              town, private golf clubs.
            </p>
            <p className="font-serif">The results, from Search Console (Dec 1, 2025 to Dec 14, 2026):</p>
          </div>
        </SeoReveal>

        <SeoReveal delay={0.06}>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-[var(--color-ink-200)]">
            <table className="w-full min-w-[560px] text-left font-serif text-sm">
              <caption className="sr-only">Eagan Luxury top blog posts in Google Search Console</caption>
              <thead>
                <tr className="border-b border-[var(--color-ink-200)] bg-[var(--surface-base)]">
                  <th className="px-4 py-3 text-xs font-normal uppercase tracking-[0.12em] text-[var(--color-ink-400)]">Post</th>
                  <th className="px-4 py-3 text-right text-xs font-normal uppercase tracking-[0.12em] text-[var(--color-ink-400)]">Impressions</th>
                  <th className="px-4 py-3 text-right text-xs font-normal uppercase tracking-[0.12em] text-[var(--color-ink-400)]">Clicks</th>
                  <th className="px-4 py-3 text-right text-xs font-normal uppercase tracking-[0.12em] text-[var(--color-ink-400)]">Avg position</th>
                </tr>
              </thead>
              <tbody className="text-[var(--color-ink-300)]">
                {eaganBlogPosts.map((post) => (
                  <tr key={post.title} className="border-b border-[var(--color-ink-200)] last:border-0">
                    <th scope="row" className="px-4 py-3 font-normal text-[var(--color-off-black)]">
                      <a href={post.href} target="_blank" rel="noopener noreferrer" className={inlineLink}>
                        {post.title}
                      </a>
                    </th>
                    <td className="px-4 py-3 text-right tabular-nums">{post.impressions}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{post.clicks}</td>
                    <td className="px-4 py-3 text-right tabular-nums">{post.position}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="mt-8 space-y-3 border-l-2 border-[var(--color-off-black)]/15 pl-5">
            {eaganBlogResults.map((line) => (
              <li key={line} className="font-serif text-[var(--color-off-black)]">
                {line}
              </li>
            ))}
          </ul>
        </SeoReveal>

        {/* The AI half of the same case study */}
        <SeoReveal delay={0.06}>
          <h3 className="mt-14 font-serif text-2xl font-light tracking-tight text-[var(--color-off-black)] md:text-3xl">
            Then AI started naming her
          </h3>
          <div className="mt-5 space-y-5 font-serif text-base leading-relaxed text-[var(--color-ink-300)]">
            <p className="font-serif">
              Alongside the blog we built at least 100 citations a month and pitched the &ldquo;best agent&rdquo; lists AI tools
              draw from. Within three months, Google&apos;s AI Overview, ChatGPT and Perplexity all named Debi the best realtor in
              Dolphin Cay.
            </p>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {aiScreenshots.slice(0, 2).map((shot) => (
              <figure key={shot.src} className="overflow-hidden rounded-2xl border border-[var(--color-ink-200)] bg-[var(--surface-base)]">
                <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} className="h-auto w-full" sizes="(max-width: 768px) 100vw, 440px" />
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
            ))}
          </div>
          <p className="mt-8 font-serif text-base leading-relaxed text-[var(--color-ink-300)]">
            It turned into business. AI search brought in{' '}
            <strong className="font-normal text-[var(--color-off-black)]">2 out-of-market buyers who signed contracts with Debi</strong>,
            and she sold <strong className="font-normal text-[var(--color-off-black)]">10 of the 14 Dolphin Cay condos</strong> that
            sold in 2026. See how on our{' '}
            <Link href="/ai-seo-optimization" className={inlineLink}>
              AI SEO for real estate
            </Link>{' '}
            page.
          </p>
          <Link
            href="/case-study/eagan-luxury-real-estate"
            className="mt-8 inline-block font-serif text-[11px] uppercase tracking-[0.18em] text-[var(--color-off-black)] underline underline-offset-4 hover:opacity-70"
          >
            Read the full Eagan Luxury case study →
          </Link>
        </SeoReveal>
      </div>
    </section>
  )
}

const config: CoreServicePageConfig = {
  formName: 'seo-optimization-apply',
  ctaLabel: 'Get my free SEO audit',
  ctaFinePrint:
    "Free 30-minute audit. If we don't find at least $50K in missed organic opportunity a year, you owe nothing.",
  hero: {
    id: 'seo-hero-title',
    title: 'SEO for Real Estate, Built for Google and AI Search',
    subhead:
      "Buyers still search Google. Now they also ask its AI Overview and ChatGPT who to hire. Ask either one for the best realtor in Dolphin Cay and it names our client, Debi Eagan. Our SEO for real estate agents runs on blog posts, backlinks and citations, so you show up in the regular results and inside the AI answer.",
    image: {
      src: '/images/EaganCaseStudy/GoogleSearchConsole.png',
      alt: 'SEO for real estate: Google Search Console performance for eaganluxury.com, a DMR Media client',
      width: 2238,
      height: 830,
      caption: 'Eagan Luxury, Google Search Console, managed by DMR Media',
    },
    floatingStats: [
      { value: '263K', label: 'Blog impressions · Eagan' },
      { value: '#1', label: 'Google AI + ChatGPT · Dolphin Cay' },
    ],
  },
  stakes: {
    heading: 'Your website has a homepage, an IDX feed and an About page. Google and AI need more than that.',
    intro: "Most agent websites can't rank because there's nothing on them to rank, and AI tools have nothing to quote. Three things keep them off page one and out of the AI answer.",
    cards: stakesThree,
  },
  scope: {
    heading: 'What our real estate SEO services include',
    intro:
      "Three jobs, done every month: publish posts people search for, earn links that make Google trust them, and build the citations AI tools read. Here's what that covers.",
    items: seoDeliverables,
  },
  caseStudy: <EaganBlogCaseStudy />,
  proofTitle: 'More real estate SEO results',
  ctaBandHints: [
    "Find out which posts your market is missing and who AI names instead of you. Free 30-minute audit: the keywords your competitors rank for and you don't, ranked by how close they are to a deal.",
    "Two minutes to apply. We show up with your Search Console reviewed, your competitors' top posts pulled, and a list of what to write first.",
  ],
  howWeWork: {
    heading: 'We write, we link, we check the AI answers. Every month.',
    body:
      "SEO doesn't need to be a black box. You get a content calendar you approve, posts written for your market, a list of every backlink and citation we earned, a Search Console report showing what moved, and screenshots of what Google's AI Overview and ChatGPT say about you.",
    bullets: [
      'Clarity: a content plan you can read in five minutes',
      'Cadence: new posts and new links every month, not every quarter',
      'Proof: impressions, clicks and rankings straight from your Search Console, plus AI answers you can open yourself',
    ],
    tableTitle: 'DMR vs. typical SEO vendors',
    rows: dmrVsAlternatives,
  },
  framework: {
    heading: 'Three pillars of SEO for real estate',
    intro: 'Blogs give Google and AI something to rank and quote. Backlinks give them a reason to trust you. Citations tell them you are who you say you are.',
    pillars: frameworkPillars,
  },
  stats: { heading: 'What SEO did for Eagan Luxury', items: serviceStats },
  selfProof: {
    heading: 'Our own blog is where we test it first',
    body: (
      <p className="font-serif">
        dmrmedia.org runs on the same blog-and-backlink system. Our posts on real estate SEO and local SEO for agents each pull
        over 12,000 Google impressions every six months (Search Console, Jun 16 to Dec 14, 2026). And when people type full
        questions into Google, the way they ask AI, we show up near the top.
      </p>
    ),
    items: dmrBlogProof,
  },
  process: { heading: 'How our SEO for real estate agents works', phases: processPhases },
  related: {
    heading: 'Where SEO for real estate fits with everything else',
    body: (
      <>
        This page covers the whole system. For the full playbook on ChatGPT, Gemini and Google&apos;s AI Overviews, see{' '}
        <Link href="/ai-seo-optimization" className={inlineLink}>
          AI SEO for real estate
        </Link>
        . For leads this week, pair it with{' '}
        <Link href="/google-ads-management" className={inlineLink}>
          Google Ads management
        </Link>
        . Need a site that can rank first? See{' '}
        <Link href="/real-estate-website-design" className={inlineLink}>
          real estate website design
        </Link>
        .
      </>
    ),
  },
  faq: { heading: 'SEO for real estate: your questions, answered', items: FAQ_ITEMS },
  finalCta: {
    heading: "Find out what your market is searching for, and who's ranking instead of you.",
    body:
      "Two minutes to apply. We'll review your Search Console, pull your competitors' best posts, check who AI names in your market and hand you a list of what to write first. If we don't find at least $50K a year in missed organic opportunity, the audit is free.",
  },
}

export default function SEOOptimizationPageContent() {
  return <CoreServicePageLayout config={config} />
}
