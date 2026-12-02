import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '../google-general/google-general-landing.css'

/** Post-booking page (after a Cal.com booking), not for search or general crawling. */
export const metadata: Metadata = {
  title: 'Wait, Your Call Is Not Yet Confirmed | DMR Media',
  description: 'Watch the 1-minute video, confirm the calendar invite, and get ready for your call with DMR Media.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
}

export default function ThankYouCalLayout({ children }: { children: ReactNode }) {
  return children
}
