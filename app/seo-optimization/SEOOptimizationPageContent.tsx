'use client'

import Link from 'next/link'
import CoreServicePageLayout, { type CoreServicePageConfig } from '@/components/service/CoreServicePageLayout'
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
            How a St. Pete condo agent got 263,198 Google impressions from her blog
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
    title: 'Real Estate SEO Services That Get Your Blog on Page One',
    subhead:
      "One blog post on Eagan Luxury's website pulled 85,586 Google impressions in a year. We write the posts your buyers and sellers are already searching for, then earn the backlinks that move them up Google's results. For agents and teams, and nobody else.",
    image: {
      src: '/images/EaganCaseStudy/GoogleSearchConsole.png',
      alt: 'Google Search Console performance for eaganluxury.com, a real estate SEO client of DMR Media',
      width: 2238,
      height: 830,
      caption: 'Eagan Luxury, Google Search Console, managed by DMR Media',
    },
    floatingStats: [
      { value: '263K', label: 'Blog impressions · Eagan' },
      { value: '19×', label: 'Monthly impressions · Eagan' },
    ],
  },
  stakes: {
    heading: 'Your website has a homepage, an IDX feed and an About page. Google needs more than that.',
    intro: "Most agent websites can't rank because there's nothing on them to rank. Three things keep them off page one.",
    cards: stakesThree,
  },
  scope: {
    heading: 'What our real estate SEO services include',
    intro:
      "Two jobs, done every month: publish posts people search for, and earn links that make Google trust them. Here's what that covers.",
    items: seoDeliverables,
  },
  caseStudy: <EaganBlogCaseStudy />,
  proofTitle: 'More real estate SEO results',
  ctaBandHints: [
    "Find out which posts your market is missing. Free 30-minute audit: the keywords your competitors rank for and you don't, ranked by how close they are to a deal.",
    "Two minutes to apply. We show up with your Search Console reviewed, your competitors' top posts pulled, and a list of what to write first.",
  ],
  howWeWork: {
    heading: 'We write, we link, we report. Every month.',
    body:
      "SEO doesn't need to be a black box. You get a content calendar you approve, posts written for your market, a list of every backlink we earned, and a Search Console report showing what moved.",
    bullets: [
      'Clarity: a content plan you can read in five minutes',
      'Cadence: new posts and new links every month, not every quarter',
      'Proof: impressions, clicks and rankings straight from your Search Console',
    ],
    tableTitle: 'DMR vs. typical SEO vendors',
    rows: dmrVsAlternatives,
  },
  framework: {
    heading: 'Three pillars of real estate SEO',
    intro: 'Blogs give Google something to rank. Backlinks give it a reason to trust you. A clean site lets both work.',
    pillars: frameworkPillars,
  },
  stats: { heading: 'What blog SEO did for Eagan Luxury', items: serviceStats },
  selfProof: {
    heading: 'Our own blog is where we test it first',
    body: (
      <p className="font-serif">
        dmrmedia.org runs on the same blog-and-backlink system. Our posts on real estate SEO and local SEO for agents each pull
        over 12,000 Google impressions every six months (Search Console, Jun 16 to Dec 14, 2026). Start with{' '}
        <Link href="/blog/what-is-seo-in-real-estate" className={inlineLink}>
          what SEO in real estate means
        </Link>
        .
      </p>
    ),
    items: dmrBlogProof,
  },
  process: { heading: 'How our real estate SEO works', phases: processPhases },
  related: {
    heading: 'Where SEO fits with everything else',
    body: (
      <>
        Blog SEO wins Google&apos;s regular results. For ChatGPT, Gemini and Google&apos;s AI Overviews, see our{' '}
        <Link href="/ai-seo-optimization" className={inlineLink}>
          AI SEO services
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
  faq: { heading: 'Real estate SEO questions, answered', items: FAQ_ITEMS },
  finalCta: {
    heading: "Find out what your market is searching for, and who's ranking instead of you.",
    body:
      "Two minutes to apply. We'll review your Search Console, pull your competitors' best posts and hand you a list of what to write first. If we don't find at least $50K a year in missed organic opportunity, the audit is free.",
  },
}

export default function SEOOptimizationPageContent() {
  return <CoreServicePageLayout config={config} />
}
