import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '../../landing/google-general/google-general-landing.css'
import { channelLandingMetadata } from '@/lib/landing/channel-landing-metadata'
import { googleAdsLpConfig } from './google-ads-lp-config'

/** Paid-traffic Google Ads page, not for search or general crawling. */
export const metadata: Metadata = {
  ...channelLandingMetadata(googleAdsLpConfig),
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      'max-image-preview': 'none',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
}

export default function GoogleAdsManagementLpLayout({ children }: { children: ReactNode }) {
  return children
}
