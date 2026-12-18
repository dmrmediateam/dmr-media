import type { Metadata } from 'next'
import '@/app/landing/google-general/google-general-landing.css'
import SEOWrapper from '@/components/SEOWrapper'
import { listMls, listStatesWithCoverage } from '@/data/mlsRegistry'
import type { CoverageMls, CoverageState } from '@/components/mls/MlsCoverageList'
import MlsHubContent from './MlsHubContent'
import { HUB_META, HUB_PATH, hubFaqs } from './hub-data'

const BASE = 'https://www.dmrmedia.org'
const URL = `${BASE}${HUB_PATH}`

// Counts and names come from the registry, so the page never claims more than the data holds.
// Only the fields the directory needs, so the full registry stays out of the client bundle.
const ITEMS: CoverageMls[] = listMls().map((e) => ({ slug: e.slug, name: e.name, acronym: e.acronym, states: e.states }))
const STATES: CoverageState[] = listStatesWithCoverage().map((s) => ({ code: s.code, name: s.name, isState: s.isState, count: s.count }))
const MLS_COUNT = ITEMS.length
/** U.S. states with at least one MLS, not counting DC (which the copy names separately). */
const STATE_COUNT = STATES.filter((s) => s.isState && s.code !== 'DC').length
const FAQS = hubFaqs(MLS_COUNT, STATE_COUNT)

export const metadata: Metadata = {
  title: HUB_META.title,
  description: HUB_META.description,
  // MLS-coverage terms only. "IDX website(s) for realtors" terms belong to /services/agent-websites.
  keywords: ['MLS integrations', 'MLS IDX integration', 'IDX Broker MLS coverage', 'supported MLS list', 'MLS IDX feed'].join(', '),
  alternates: { canonical: URL },
  openGraph: {
    title: HUB_META.title,
    description: HUB_META.description,
    url: URL,
    siteName: 'DMR Media',
    type: 'website',
  },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
}

export default function MlsIntegrationsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <SEOWrapper slug={HUB_PATH}>
        <MlsHubContent items={ITEMS} states={STATES} mlsCount={MLS_COUNT} stateCount={STATE_COUNT} faqs={FAQS} />
      </SEOWrapper>
    </>
  )
}
