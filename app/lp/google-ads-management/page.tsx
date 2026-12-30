'use client'

import ChannelLandingPageContent from '@/components/landing/ChannelLandingPageContent'
import ConversionLandingBody from '@/components/landing/conversion/ConversionLandingBody'
import { scrollToHeroForm } from '@/components/landing/conversion/ConversionSections'
import GoogleAdsRoiCalculator from '@/components/service/GoogleAdsRoiCalculator'
import GoogleAdsShowcase from './GoogleAdsShowcase'
import { googleAdsLpConfig } from './google-ads-lp-config'

/** Paid-traffic Google Ads page: no header, the site footer, and one form at the top. */
export default function GoogleAdsManagementLpPage() {
  return (
    <ChannelLandingPageContent
      config={googleAdsLpConfig}
      hideHeader
      siteFooter
      body={
        <ConversionLandingBody
          config={googleAdsLpConfig}
          showcase={<GoogleAdsShowcase />}
          afterProof={
            <div className="[--seo-section-y:theme(spacing.20)] md:[--seo-section-y:theme(spacing.28)]">
              <GoogleAdsRoiCalculator onApply={scrollToHeroForm} ctaLabel="Get my plan & pricing" />
            </div>
          }
        />
      }
    />
  )
}
