import type { Metadata } from 'next'
import SEOWrapper from '@/components/SEOWrapper'
import SEOOptimizationPageContent from './SEOOptimizationPageContent'
import { FAQ_ITEMS } from './seo-data'

const BASE = 'https://www.dmrmedia.org'

const TITLE = 'Real Estate SEO Services: Blogs + Backlinks | DMR Media'
const DESCRIPTION =
  'Real estate SEO services built on what Google still ranks: blog posts buyers search for and backlinks that earn trust. See how Eagan Luxury got 263K impressions.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'real estate seo services',
    'real estate seo company',
    'seo for real estate agents',
    'seo for realtors',
    'real estate seo agency',
    'real estate backlinks',
    'real estate link building',
    'real estate content marketing',
  ].join(', '),
  alternates: {
    canonical: `${BASE}/seo-optimization`,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE}/seo-optimization`,
    siteName: 'DMR Media',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}

export default function SEOOptimizationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <SEOWrapper slug="/seo-optimization">
        <SEOOptimizationPageContent />
      </SEOWrapper>
    </>
  )
}
