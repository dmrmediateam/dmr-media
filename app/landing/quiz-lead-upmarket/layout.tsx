import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '../google-general/google-general-landing.css'

/** Paid/social quiz funnel, up-market angle (copy of /landing/lead-quiz), not for search or general crawling. */
export const metadata: Metadata = {
  title: 'The Next $10M Comes From Bigger Deals | DMR Media',
  description:
    'Same $10M at twice the price point is half the closings. Take the 60-second quiz to see where you stand and the path to your first (or next) $5M listing.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
}

export default function QuizUpmarketLayout({ children }: { children: ReactNode }) {
  return children
}
