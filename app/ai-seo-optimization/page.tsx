import type { Metadata } from 'next'
import SEOWrapper from '@/components/SEOWrapper'
import AiSeoOptimizationPageContent from './AiSeoOptimizationPageContent'
import { FAQ_ITEMS } from './ai-seo-data'

const BASE = 'https://www.dmrmedia.org'
const TITLE = 'AI SEO for Real Estate: AI Overviews + Citations | DMR Media'
const DESCRIPTION =
  "AI SEO for real estate agents: get named when buyers ask ChatGPT, Gemini or Google's AI Overviews for the best agent. Proven with Eagan Luxury in 3 months."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'ai seo for real estate',
    'ai seo for real estate agents',
    'ai seo services',
    'ai seo agency',
    'ai overview optimization',
    'how to rank in ai overviews',
    'how to rank in chatgpt',
    'generative engine optimization services',
    'ai citations',
  ].join(', '),
  alternates: {
    canonical: `${BASE}/ai-seo-optimization`,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${BASE}/ai-seo-optimization`,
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

export default function AiSeoOptimizationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <SEOWrapper slug="/ai-seo-optimization">
        <AiSeoOptimizationPageContent />
      </SEOWrapper>
    </>
  )
}
