/**
 * Content Registry — DMR Media
 *
 * Single source of truth for all page metadata.
 * Used by: sitemap generation, SEOWrapper (breadcrumbs + structured data),
 * and meta fallback logic.
 *
 * Priority scale:  1.0 = homepage  |  0.8 = core service/landing pages
 *                  0.7 = case studies / blog index  |  0.5 = supporting pages
 *                  0.3 = legal / utility pages
 */

export type ChangeFrequency = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'

export interface ContentEntry {
  slug: string            // Absolute path e.g. "/seo-optimization"
  title: string           // Page <title> / schema headline
  description: string     // Meta description (≤ 160 chars)
  publishDate: string     // ISO date "YYYY-MM-DD" — when page first went live
  modifiedDate: string    // ISO date — last meaningful content edit
  category: string        // Primary category for structured-data
  tags: string[]
  priority: number        // Sitemap priority 0.0–1.0
  changeFrequency: ChangeFrequency
}

export const contentRegistry: ContentEntry[] = [
  // ─── Core Pages ────────────────────────────────────────────────────────────
  {
    slug: '/',
    title: 'Luxury Real Estate Marketing Agency | DMR Media',
    description:
      'DMR Media is a luxury real estate marketing agency for agents and teams: websites, SEO, AI search, and Google Ads that bring exclusive buyer and seller leads.',
    publishDate: '2024-06-01',
    modifiedDate: '2026-11-15',
    category: 'Agency',
    tags: [
      'luxury real estate marketing agency',
      'real estate marketing agency',
      'real estate marketing companies',
      'luxury real estate marketing',
    ],
    priority: 1.0,
    changeFrequency: 'weekly',
  },
  {
    slug: '/services',
    title: 'Marketing Services for Luxury Real Estate | DMR Media',
    description:
      'Websites, Google Ads, lead generation, and development marketing for luxury real estate. Qualified leads in your CRM within 2 weeks, or we refund you everything.',
    publishDate: '2024-06-01',
    modifiedDate: '2026-09-25',
    category: 'Services',
    tags: ['real estate services', 'digital marketing', 'luxury real estate'],
    priority: 0.9,
    changeFrequency: 'monthly',
  },
  {
    slug: '/contact',
    title: 'Contact DMR Media | Luxury Real Estate Marketing',
    description:
      'Get in touch with DMR Media. Schedule a strategy call or send us a message about your luxury real estate marketing goals.',
    publishDate: '2024-06-01',
    modifiedDate: '2026-12-08',
    category: 'Contact',
    tags: ['contact', 'strategy call', 'real estate marketing'],
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    slug: '/about',
    title: 'About DMR Media | Luxury Real Estate Marketing Agency',
    description:
      'Our story, client case studies, website samples, and blog—how DMR Media serves luxury agents and teams with SEO, Google Ads, and web.',
    publishDate: '2026-05-04',
    modifiedDate: '2026-05-04',
    category: 'Agency',
    tags: ['about DMR Media', 'luxury real estate marketing', 'case studies', 'portfolio'],
    priority: 0.75,
    changeFrequency: 'monthly',
  },

  {
    slug: '/blog',
    title: 'Real Estate Marketing Insights | DMR Media Blog',
    description:
      'Strategy, timing, and positioning intelligence for the luxury real estate market. SEO intel, campaign architecture, and conversion systems.',
    publishDate: '2024-07-01',
    modifiedDate: '2026-02-20',
    category: 'Blog',
    tags: ['real estate blog', 'marketing insights', 'luxury real estate'],
    priority: 0.8,
    changeFrequency: 'weekly',
  },
  {
    slug: '/case-studies',
    title: 'Client Case Studies | DMR Media Results',
    description:
      'Real results for luxury real estate professionals: 19x daily clicks, 46 leads in 3 weeks, 21x search impressions. See how DMR Media delivers.',
    publishDate: '2024-08-01',
    modifiedDate: '2026-02-01',
    category: 'Case Studies',
    tags: ['case studies', 'real estate marketing results', 'SEO results'],
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    slug: '/calendar',
    title: 'Apply for a Fit Call | DMR Media',
    description:
      'Apply to see if DMR Media is the right marketing partner for your real estate business. Book a mutual-fit strategy call with 5-star Trustpilot and Google reviews and SEMrush Agency recognition.',
    publishDate: '2024-06-01',
    modifiedDate: '2026-04-18',
    category: 'Booking',
    tags: [
      'apply',
      'strategy call',
      'fit call',
      'real estate marketing consultation',
      'book a call',
    ],
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  {
    slug: '/cake',
    title: 'Listings, not cake | DMR Media Specialists',
    description:
      'The cake does not get you listings—our system does. A private intro for agents and teams we believe we can help: Google, SEO, and proof from real case studies.',
    publishDate: '2026-04-24',
    modifiedDate: '2026-04-24',
    category: 'Campaign',
    tags: ['outreach', 'real estate marketing', 'DMR Media Specialists'],
    priority: 0.35,
    changeFrequency: 'monthly',
  },

  // ─── Service Pages ──────────────────────────────────────────────────────────
  {
    slug: '/seo-optimization',
    title: 'SEO for Real Estate Agents: Google + AI Search | DMR Media',
    description:
      'SEO for real estate, built for Google and AI search: blog posts, backlinks and citations that get agents ranked and named in AI Overviews and ChatGPT.',
    publishDate: '2024-06-15',
    modifiedDate: '2026-12-16',
    category: 'SEO',
    tags: [
      'seo for real estate',
      'real estate seo',
      'real estate seo services',
      'real estate seo company',
      'seo for real estate agents',
      'seo for realtors',
      'real estate seo agency',
      'real estate backlinks',
      'real estate link building',
      'real estate content marketing',
    ],
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  {
    slug: '/ai-seo-optimization',
    title: 'AI SEO for Real Estate: AI Overviews + Citations | DMR Media',
    description:
      "AI SEO for real estate agents: get named when buyers ask ChatGPT, Gemini or Google's AI Overviews for the best agent. Proven with Eagan Luxury in 3 months.",
    publishDate: '2026-12-16',
    modifiedDate: '2026-12-16',
    category: 'SEO',
    tags: [
      'ai seo for real estate',
      'ai seo for real estate agents',
      'ai seo services',
      'ai seo agency',
      'ai overview optimization',
      'how to rank in ai overviews',
      'how to rank in chatgpt',
      'generative engine optimization services',
      'ai citations',
    ],
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  {
    slug: '/google-ads-management',
    title: 'Real Estate PPC Agency & Google Ads Management | DMR Media',
    description:
      'A real estate PPC agency for agents and teams: Google Ads Search, Local Services Ads, Performance Max, and retargeting, managed to booked appointments.',
    publishDate: '2024-06-15',
    modifiedDate: '2026-11-15',
    category: 'Google Ads',
    tags: [
      'PPC management for real estate',
      'real estate PPC management',
      'real estate PPC',
      'pay per click management for realtors',
      'Google Ads management for real estate',
    ],
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  {
    slug: '/chatgpt-ads-real-estate',
    title: 'ChatGPT Ads for Real Estate Agents & Teams | DMR Media',
    description:
      'ChatGPT Ads for real estate agents and teams, run by DMR Media: creative, landing paths, and CRM handoffs tied to qualified conversations.',
    publishDate: '2026-05-11',
    modifiedDate: '2026-10-12',
    category: 'Paid Media',
    tags: [
      'ChatGPT ads for real estate agents',
      'ChatGPT ads for real estate teams',
      'ChatGPT ads real estate',
      'ChatGPT ads for realtors',
      'OpenAI ads real estate',
      'AI advertising luxury real estate',
      'ChatGPT marketing for agents',
    ],
    priority: 0.78,
    changeFrequency: 'weekly',
  },
  {
    slug: '/real-estate-lead-generation',
    title: 'Real Estate Lead Generation Services | DMR Media',
    description:
      'Real estate lead generation services for agents and teams: exclusive buyer leads from SEO, Google Ads, landing pages, and CRM follow-up. Seller campaigns available.',
    publishDate: '2026-04-18',
    modifiedDate: '2026-11-15',
    category: 'Lead Generation',
    tags: [
      'real estate lead generation',
      'luxury real estate lead generation',
      'real estate lead generation system',
      'real estate lead generation services',
    ],
    priority: 0.89,
    changeFrequency: 'weekly',
  },
  {
    slug: '/seller-lead-generation',
    title: 'Seller Lead Generation for Realtors | DMR Media',
    description:
      'Exclusive seller and listing leads for realtors: home valuation campaigns on Google, manual valuations, and nurture that turns homeowners into listings.',
    publishDate: '2026-11-15',
    modifiedDate: '2026-11-15',
    category: 'Lead Generation',
    tags: [
      'seller lead generation',
      'real estate seller leads',
      'seller leads for realtors',
      'listing leads for realtors',
      'real estate listing lead generation',
    ],
    priority: 0.89,
    changeFrequency: 'weekly',
  },
  {
    slug: '/luxury-development-marketing',
    title: 'Luxury Development Marketing | DMR Media',
    description:
      'End-to-end marketing for luxury developments. From presale positioning through sellout, combining brand, website, SEO, and paid media.',
    publishDate: '2026-04-18',
    modifiedDate: '2026-04-28',
    category: 'Luxury Development',
    tags: [
      'luxury development marketing',
      'development marketing services',
      'new construction marketing',
      'presale marketing',
    ],
    priority: 0.88,
    changeFrequency: 'weekly',
  },
  {
    slug: '/single-property-websites',
    title: 'Single Property Websites | Luxury Listing Marketing | DMR Media',
    description:
      'Dedicated single-property websites for luxury listings. Custom design, SEO optimization, and integrated Google Ads campaigns to accelerate sales.',
    publishDate: '2026-04-18',
    modifiedDate: '2026-04-28',
    category: 'Single Property Websites',
    tags: ['single property website', 'listing website', 'luxury listing microsite', 'real estate property site'],
    priority: 0.87,
    changeFrequency: 'weekly',
  },
  {
    slug: '/property-marketing',
    title: 'New Development & Condo Property Marketing | DMR Media',
    description:
      'Property marketing for new developments, luxury condos, and trophy listings. Dedicated sites, 30-day Google Ads bursts with media included, and launch email copy.',
    publishDate: '2024-06-15',
    modifiedDate: '2026-04-28',
    category: 'Property Marketing',
    tags: [
      'luxury property marketing',
      'property marketing for real estate',
      'luxury listing marketing',
      'property marketing campaigns',
    ],
    priority: 0.85,
    changeFrequency: 'monthly',
  },
  {
    slug: '/analytics-reporting',
    title: 'Analytics & Reporting for Real Estate | DMR Media',
    description:
      'Transparent dashboards for every decision. Real-time analytics and weekly reporting for SEO, Google Ads, lead generation, and all marketing channels.',
    publishDate: '2024-07-01',
    modifiedDate: '2026-04-28',
    category: 'Analytics',
    tags: [
      'analytics and reporting for real estate',
      'real estate analytics',
      'real estate reporting',
      'marketing analytics for real estate',
    ],
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    slug: '/services/agent-websites',
    title: 'IDX Websites for Realtors: Design & Development | DMR Media',
    description:
      'IDX websites for realtors, designed to your brand: live MLS search on your own domain, listing pages Google can read, and lead capture built in.',
    publishDate: '2026-06-12',
    modifiedDate: '2026-11-20',
    category: 'Website Design',
    tags: [
      'idx website',
      'idx websites for realtors',
      'idx real estate websites',
      'real estate website with idx',
      'idx website development',
    ],
    priority: 0.89,
    changeFrequency: 'weekly',
  },
  {
    slug: '/services/crm-automation',
    title: 'Real Estate CRM Automation — Lead Routing & Follow-Up Systems | DMR Media',
    description:
      'Real estate CRM automation: instant lead routing, branded follow-up sequences, and pipeline dashboards that tie to GCI. 30-day pilot guarantee.',
    publishDate: '2026-06-12',
    modifiedDate: '2026-06-12',
    category: 'Lead Generation',
    tags: [
      'real estate CRM automation',
      'automated lead follow up real estate',
      'real estate lead nurturing',
      'real estate lead routing',
      'CRM automation for real estate agents',
    ],
    priority: 0.88,
    changeFrequency: 'weekly',
  },

  // ─── Case Study Pages ───────────────────────────────────────────────────────
  {
    slug: '/case-study/vignette-realty',
    title: 'Vignette Realty — 71% Lower Cost Per Lead in 30 Days | DMR Media',
    description:
      'DMR Media rebuilt Vignette Realty’s Google Ads from Smart campaigns to intent-based Search and Demand Gen. Cost per conversion fell from $317 to $93 while qualified leads rose 50% at 27% lower spend.',
    publishDate: '2026-06-29',
    modifiedDate: '2026-06-29',
    category: 'Case Study',
    tags: ['Google Ads', 'Demand Gen', 'Western North Carolina', 'AI lead nurture'],
    priority: 0.75,
    changeFrequency: 'monthly',
  },
  {
    slug: '/case-study/willow-brook-realty',
    title: 'Willow Brook Realty — 46 Leads & 2 Clients in 3 Weeks | DMR Media',
    description:
      'From zero visibility to 46 leads and 2 new clients in 3 weeks with local SEO, Google Business Profile optimization, and targeted ads across Vermont and New Hampshire.',
    publishDate: '2025-03-01',
    modifiedDate: '2026-01-15',
    category: 'Case Study',
    tags: ['local SEO', 'Google Business Profile', 'Vermont real estate', 'lead generation'],
    priority: 0.75,
    changeFrequency: 'monthly',
  },
  {
    slug: '/case-study/eagan-luxury-real-estate',
    title: 'Eagan Luxury: $10.47M More in Volume, a 40% Increase | DMR Media',
    description:
      'How DMR Media rebuilt Eagan Luxury\'s 4 websites into one, ran Google Ads on $5,003 for the year, and made Debi Eagan the #1 Realtor in Dolphin Cay on AI search. Result: $10.47M more in Volume, a 40% increase.',
    publishDate: '2025-12-17',
    modifiedDate: '2026-12-11',
    category: 'Case Study',
    tags: ['website consolidation', 'Google Ads', 'AI SEO', 'luxury real estate', 'St. Petersburg'],
    priority: 0.75,
    changeFrequency: 'monthly',
  },
  {
    slug: '/case-study/jade-legendary-real-estate',
    title: 'Jade Legendary Real Estate — 3x Leads in 90 Days | DMR Media',
    description:
      "Tripled inbound pipeline for a boutique broker by rebuilding her search footprint and automations around the way luxury buyers actually shop.",
    publishDate: '2025-04-01',
    modifiedDate: '2026-01-10',
    category: 'Case Study',
    tags: ['lead generation', 'local SEO', 'automation', 'luxury real estate'],
    priority: 0.75,
    changeFrequency: 'monthly',
  },
  {
    slug: '/case-study/marquis-farwell-group',
    title: 'Marquis + Farwell Group — 19x Daily Clicks in Sonoma County | DMR Media',
    description:
      'Transformed organic visibility in Sonoma County, growing from 2 clicks per day to 38 clicks per day while generating qualified buyer leads directly from search.',
    publishDate: '2025-05-01',
    modifiedDate: '2026-01-10',
    category: 'Case Study',
    tags: ['organic SEO', 'Sonoma County real estate', 'luxury real estate growth'],
    priority: 0.75,
    changeFrequency: 'monthly',
  },
  {
    slug: '/case-study/hitchcock-properties',
    title: 'Hitchcock Properties — 88% Lower CPL for Vacation Rental Leads | DMR Media',
    description:
      'Brenton Hitchcock cut cost-per-lead from $86.36 to $10.46 with niche Google Search and P-Max for vacation rental buyers in Panama City Beach.',
    publishDate: '2026-03-01',
    modifiedDate: '2026-03-19',
    category: 'Case Study',
    tags: ['Google Ads', 'vacation rentals', 'Performance Max', 'Panama City Beach'],
    priority: 0.75,
    changeFrequency: 'monthly',
  },
  {
    slug: '/case-study/michael-seo-transformation',
    title: 'Michael SEO Transformation — 21x Search Impressions | DMR Media',
    description:
      'A modern IDX relaunch that grew search impressions 21x and rebuilt an agent\'s online authority after years of stagnant visibility.',
    publishDate: '2025-02-01',
    modifiedDate: '2025-12-01',
    category: 'Case Study',
    tags: ['IDX website', 'SEO relaunch', 'search impressions', 'real estate SEO'],
    priority: 0.75,
    changeFrequency: 'monthly',
  },
  {
    slug: '/real-estate-website-design',
    title: 'Luxury Real Estate Website Design | DMR Media',
    description:
      'Luxury real estate website design for agents, teams, and developments: DesignRush-nominated builds, IDX search, and lead capture that feeds your CRM.',
    publishDate: '2026-04-18',
    modifiedDate: '2026-10-21',
    category: 'Website Design',
    tags: [
      'real estate website design',
      'custom real estate website developer',
      'luxury real estate website',
      'real estate web development',
      'real estate website agency',
    ],
    priority: 0.88,
    changeFrequency: 'weekly',
  },

  // ─── Portfolio / Samples ─────────────────────────────────────────────────────
  {
    slug: '/real-estate-agent-website-samples',
    title: 'Real Estate Agent Website Examples & Templates | DMR Media',
    description:
      'Real estate agent website examples from award-winning designs. Legendary Real Estate, Eagan Luxury, Carole Tierney, Valoria Homes—custom sites built for top agents, teams, and brokers.',
    publishDate: '2026-03-01',
    modifiedDate: '2026-09-04',
    category: 'Portfolio',
    tags: ['real estate agent website examples', 'real estate website examples', 'real estate website design', 'luxury real estate websites', 'agent websites'],
    priority: 0.7,
    changeFrequency: 'monthly',
  },

  {
    slug: '/mls-integrations',
    title: 'MLS IDX Integration for Real Estate Websites | DMR Media',
    description:
      'IDX websites for realtors in every state. DMR connects 600+ MLSs through IDX Broker on custom real estate websites with a 14-day qualified-lead guarantee.',
    publishDate: '2026-04-01',
    modifiedDate: '2026-10-06',
    category: 'MLS',
    tags: ['MLS IDX integration', 'IDX website for realtors', 'IDX Broker', 'real estate website with IDX', 'real estate MLS'],
    priority: 0.65,
    changeFrequency: 'monthly',
  },

  // ─── Legal / Utility ────────────────────────────────────────────────────────
  {
    slug: '/privacy-policy',
    title: 'Privacy Policy | DMR Media',
    description: 'DMR Media privacy policy — how we collect, use, and protect your data.',
    publishDate: '2024-06-01',
    modifiedDate: '2025-06-01',
    category: 'Legal',
    tags: ['privacy policy'],
    priority: 0.3,
    changeFrequency: 'yearly',
  },
  {
    slug: '/terms-of-service',
    title: 'Terms of Service | DMR Media',
    description: 'DMR Media terms of service governing use of our website and marketing services.',
    publishDate: '2024-06-01',
    modifiedDate: '2025-06-01',
    category: 'Legal',
    tags: ['terms of service'],
    priority: 0.3,
    changeFrequency: 'yearly',
  },
  {
    slug: '/fair-housing',
    title: 'Fair Housing Statement | DMR Media',
    description: 'DMR Media is committed to fair housing principles in all real estate marketing services.',
    publishDate: '2024-06-01',
    modifiedDate: '2025-06-01',
    category: 'Legal',
    tags: ['fair housing', 'real estate compliance'],
    priority: 0.3,
    changeFrequency: 'yearly',
  },
]

/** Helper: look up a registry entry by slug */
export function getContentEntry(slug: string): ContentEntry | undefined {
  return contentRegistry.find((e) => e.slug === slug)
}

/**
 * metadataFromRegistry
 *
 * One-liner to generate a full Next.js Metadata object from the registry.
 * Use in any page:
 *
 *   export const metadata = metadataFromRegistry('/case-study/willow-brook-realty')
 *
 * Falls back to the site default description if the slug isn't registered.
 */
export function metadataFromRegistry(slug: string) {
  const BASE_URL = 'https://www.dmrmedia.org'
  const SITE_NAME = 'DMR Media'
  const FALLBACK_DESCRIPTION =
    'Specialized Google marketing, SEO, and Google Ads for luxury real estate professionals. Elevate your brand and dominate the premium property market.'

  const entry = getContentEntry(slug)
  const title = entry?.title ?? `${SITE_NAME} — Luxury Real Estate Marketing`
  const description = entry?.description ?? FALLBACK_DESCRIPTION
  const url = `${BASE_URL}${slug}`

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: 'website' as const,
    },
    twitter: {
      card: 'summary_large_image' as const,
      title,
      description,
    },
  }
}
