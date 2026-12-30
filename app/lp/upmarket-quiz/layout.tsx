import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '../../landing/google-general/google-general-landing.css'

/** Paid/social quiz funnel, up-market angle (copy of /landing/lead-quiz), not for search or general crawling. */
export const metadata: Metadata = {
  title: 'How You’re Going to Sell More Expensive Homes in 2027 | DMR Media',
  description:
    'For agents doing $10M+ a year: take the 60-second quiz to find out how you’re going to sell more expensive homes in 2027, with a roadmap tailored to your answers.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
}

export default function UpmarketQuizLayout({ children }: { children: ReactNode }) {
  return children
}
