/** @type {import('next').NextConfig} */
const THANK_YOU_NOINDEX_HEADERS = [
  {
    key: 'X-Robots-Tag',
    value: 'noindex, nofollow, noarchive, nosnippet, noimageindex',
  },
]

/** Post-checkout / post-form thank-you URLs — not for indexing or caching by crawlers. */
const thankYouHeaderRules = [
  '/landing/thank-you',
  '/landing/thank-you-q',
  '/landing/thank-you-dq',
  '/landing/thank-you-g',
  '/landing/thank-you-g-dq',
  '/landing/thank-you-feb-2026',
  '/landing/thank-you-booking',
  '/landing/thank-you-webinar',
  // Post-registration page for the webinar DQ path. Named without the
  // "thank-you-" prefix, so it must be listed here explicitly.
  '/landing/webinar-dq',
  '/thank-you',
  '/thank-you-q',
  '/thank-you-dq',
].map((source) => ({
  source,
  headers: THANK_YOU_NOINDEX_HEADERS,
}))

const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io', pathname: '/**' },
      { protocol: 'https', hostname: 'images.unsplash.com', pathname: '/**' },
      { protocol: 'https', hostname: 'via.placeholder.com', pathname: '/**' },
      // Real video frames for the video testimonials (components/VideoTestimonials.tsx)
      { protocol: 'https', hostname: 'i.ytimg.com', pathname: '/vi/**' },
    ],
  },
  // Use Next.js built-in externalization (works consistently in dev + prod)
  // Custom webpack externals caused "Cannot read properties of undefined (reading 'call')" in dev
  serverExternalPackages: ['@sanity/client'],
  async headers() {
    return [
      {
        source: '/videos/:path*.mov',
        headers: [
          { key: 'Content-Type', value: 'video/quicktime' },
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/videos/:path*',
        headers: [
          { key: 'Content-Type', value: 'video/mp4' },
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/:path*.webp',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/:path*.jpg',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      {
        source: '/:path*.png',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
      ...thankYouHeaderRules,
    ]
  },
  async rewrites() {
    return [
      { source: '/cake', destination: '/cake/index.html' },
      { source: '/cake/', destination: '/cake/index.html' },
    ]
  },
  async redirects() {
    return [
      // One URL per service (SEO keyword-gap plan, Nov 2026): duplicates consolidate into the main service pages.
      { source: '/website-and-seo', destination: '/real-estate-website-design', permanent: true },
      { source: '/seo-consulting', destination: '/seo-optimization', permanent: true },
      { source: '/services/paid-media', destination: '/google-ads-management', permanent: true },
      // Paid Google Ads landing page moved to /lp (2026-12-30); live ads and old links still point at the old URL.
      { source: '/landing/google-ads', destination: '/lp/google-ads-management', statusCode: 301 },
      // MLS pages retired (2026-12-22): the hub, every per-MLS page and every state page 301 to the IDX
      // website service page in one hop. Pattern rule, so it also covers URLs that were never in the sitemap.
      // Templates and data stay in the repo, so removing this rule brings the pages back.
      {
        source: '/mls-integrations/:path*',
        destination: '/services/agent-websites',
        statusCode: 301,
      },
      {
        source: '/dmr-media-specialists-landing.html',
        destination: '/cake',
        permanent: true,
      },
      {
        source: '/studio',
        destination: 'https://www.sanity.io/@o0TLPxe4z/studio/gc5ifcysyqpinpbd50onl6r8/default/',
        permanent: true,
      },
      {
        source: '/oplogin',
        destination: 'https://eagan-luxury.sanity.studio',
        permanent: true,
      },
      {
        source: '/market-reports',
        destination: '/blog',
        permanent: true,
      },
      // 301 redirects for 404 pages
      {
        source: '/blog/viral-content-patterns-in-real-estate-2025',
        destination: '/blog/viral-content-patterns-for-real-estate',
        permanent: true,
      },
      {
        source: '/blog/luxury-real-estate-marketing-ideas-to-print-luxury-listings',
        destination: '/blog/best-10-luxury-real-estate-marketing-tactics-for-2026',
        permanent: true,
      },
      {
        source: '/blog/real-estate-ads-every-ad-type-agents-need-to-know-in-2026',
        destination: '/google-ads-management',
        permanent: true,
      },
      // SEO explainer post retired in favor of the service page (it ranked for "seo for real estate").
      {
        source: '/blog/what-is-seo-in-real-estate',
        destination: '/seo-optimization',
        statusCode: 301,
      },
      // Google Ads blog posts retired in favor of the service page.
      {
        source: '/blog/real-estate-pay-per-click-advertising',
        destination: '/google-ads-management',
        statusCode: 301,
      },
      {
        source: '/blog/luxury-real-estate-google-ads-explained-for-u-s-agents',
        destination: '/google-ads-management',
        statusCode: 301,
      },
      {
        source: '/blog/google-ads-for-realtors',
        destination: '/google-ads-management',
        statusCode: 301,
      },
      {
        source: '/blog/the-agents-roi-guide-to-real-estate-photography-pricing-in-2026',
        destination: '/blog',
        permanent: true,
      },
      {
        source: '/blog/top-real-estate-marketing-agencies-2025',
        destination: '/blog/best-real-estate-marketing-agencies',
        permanent: true,
      },
      // Blog posts retired 2026-12-22 (zero-click cleanup). Each 301s to the closest live post;
      // the one with no close match goes to the homepage. The posts are unpublished in Sanity, not deleted.
      {
        source: '/blog/how-to-get-leads-in-real-estate-for-free',
        destination: '/blog/how-to-get-leads-as-a-real-estate-agent',
        statusCode: 301,
      },
      {
        source: '/blog/how-real-estate-agents-can-leverage-ai-to-generate-more-business-in-2026',
        destination: '/blog/chatgpt-for-real-estate-agents',
        statusCode: 301,
      },
      {
        source: '/blog/how-real-estate-agents-can-show-up-in-ai-overviews',
        destination: '/blog/how-to-utilize-geo-for-real-estate-agents',
        statusCode: 301,
      },
      {
        source: '/blog/google-for-realtors',
        destination: '/blog/real-estate-agent-google-my-business-listing',
        statusCode: 301,
      },
      {
        source: '/blog/sierra-interactive-reviews-and-seo',
        destination: '/blog/top-crm-for-real-estate',
        statusCode: 301,
      },
      {
        source: '/blog/start-2026-strong-with-the-top-luxury-real-estate-marketing-trends',
        destination: '/blog/best-10-luxury-real-estate-marketing-tactics-for-2026',
        statusCode: 301,
      },
      {
        source: '/blog/supply-demand-mastering-your-local-real-estate-market-as-a-realtor',
        destination: '/blog/mastering-your-local-real-estate-market-as-a-realtor',
        statusCode: 301,
      },
      {
        source: '/blog/real-estate-follow-up-system',
        destination: '/blog/ai-follow-up-system-for-real-estate',
        statusCode: 301,
      },
      {
        source: '/blog/the-difference-between-a-realtor-and-a-real-estate-agent',
        destination: '/blog/types-of-real-estate-agents',
        statusCode: 301,
      },
      {
        source: '/blog/real-estate-license-reciprocity-chart',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/ads',
        destination: '/google-ads-management',
        permanent: true,
      },
      {
        source: '/lead/gmb',
        destination: '/seo-optimization',
        permanent: true,
      },
      // Brokerages pages removed - redirect to homepage
      {
        source: '/brokerages',
        destination: '/',
        permanent: true,
      },
      {
        source: '/brokerages/:path*',
        destination: '/',
        permanent: true,
      },
      // Retired team profile (also filtered out in data/authors.ts).
      {
        source: '/about/alex',
        destination: '/',
        statusCode: 301,
      },
      {
        source: '/about-us/alex',
        destination: '/',
        statusCode: 301,
      },
      // Team profiles consolidated on /about
      {
        source: '/about-us',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/about-us/:slug',
        destination: '/about/:slug',
        permanent: true,
      },
      {
        source: '/case-study/rick-visions-first-realty',
        destination: '/case-studies',
        permanent: true,
      },
      // Consolidate templated city service URLs into parent pages (avoid thin duplicate content)
      {
        source: '/seo-optimization/:location',
        destination: '/seo-optimization',
        permanent: true,
      },
      {
        source: '/google-ads-management/:location',
        destination: '/google-ads-management',
        permanent: true,
      },
      {
        source: '/chatgpt-ads-real-estate/:location',
        destination: '/chatgpt-ads-real-estate',
        permanent: true,
      },
      {
        source: '/luxury-condo-websites',
        destination: '/real-estate-website-design',
        statusCode: 301,
      },
      {
        source: '/luxury-condo-websites/:path*',
        destination: '/real-estate-website-design',
        statusCode: 301,
      },
      {
        source: '/single-property-websites/:location',
        destination: '/single-property-websites',
        permanent: true,
      },
      {
        source: '/websites-for-new-developments',
        destination: '/real-estate-website-design',
        statusCode: 301,
      },
      {
        source: '/websites-for-new-developments/:path*',
        destination: '/real-estate-website-design',
        statusCode: 301,
      },
      {
        source: '/property-marketing/:location',
        destination: '/property-marketing',
        permanent: true,
      },
      {
        source: '/analytics-reporting/:location',
        destination: '/analytics-reporting',
        permanent: true,
      },
      {
        source: '/luxury-development-marketing/:location',
        destination: '/luxury-development-marketing',
        permanent: true,
      },
      {
        source: '/real-estate-lead-generation/:location',
        destination: '/real-estate-lead-generation',
        permanent: true,
      },
      {
        source: '/real-estate-seo-consultant',
        destination: '/seo-consulting',
        permanent: true,
      },
      // Webinar DQ page renamed from /landing/thank-you-webinar-dq.
      {
        source: '/landing/thank-you-webinar-dq',
        destination: '/landing/webinar-dq',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
