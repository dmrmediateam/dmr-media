import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '../google-general/google-general-landing.css'

/** Paid/social New Year quiz funnel (clone of /landing/lead-quiz), not for search or general crawling. */
export const metadata: Metadata = {
  title: '2027 Agent Success Quiz: Add $10M+ to Your Production | DMR Media',
  description:
    'The 2027 Agent Success Quiz: 60 seconds to find your next steps and a roadmap to add $10M+ to your real estate production in 2027.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
}

export default function Quiz2027Layout({ children }: { children: ReactNode }) {
  return children
}
