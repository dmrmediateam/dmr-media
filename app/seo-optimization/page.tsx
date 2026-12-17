import type { Metadata } from 'next'
import SEOWrapper from '@/components/SEOWrapper'
import SEOOptimizationPageContent from './SEOOptimizationPageContent'
import { FAQ_ITEMS } from './seo-data'

const BASE = 'https://www.dmrmedia.org'

const TITLE = 'SEO for Real Estate Agents: Google + AI Search | DMR Media'
const DESCRIPTION =
  'SEO for real estate, built for Google and AI search: blog posts, backlinks and citations that get agents ranked and named in AI Overviews and ChatGPT.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'seo for real estate',
    'real estate seo',
    'real estate seo services',
    'real estate seo company',
    'seo for real estate agents',
    'seo for realtors',
    'real estate seo agency',
    'ai seo for real estate',
    'ai overviews for real estate agents',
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
