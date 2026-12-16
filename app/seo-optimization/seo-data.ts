/** Shared copy & structured data for `/seo-optimization` (server + client).
 *
 * Focus: Google's regular results (blue links), won with blog posts and backlinks.
 * AI search (AI Overviews, ChatGPT, Gemini, Perplexity) lives on `/ai-seo-optimization`.
 *
 * Eagan Luxury figures: Google Search Console, sc-domain:eaganluxury.com,
 * Dec 1, 2025 to Dec 14, 2026 (pulled Dec 16, 2026). Monthly comparison:
 * Dec 3, 2025 to Jan 1, 2026 (2,518 impressions) vs Nov 15 to Dec 14, 2026 (48,943).
 * DMR blog figures: dmrmedia.org Search Console, Jun 16 to Dec 14, 2026.
 */

export const FAQ_ITEMS = [
  {
    question: 'What do real estate SEO services include?',
    answer:
      'Keyword research, blog posts written for your market, internal links to your listing and community pages, backlink outreach, directory citations, technical fixes and monthly Search Console reporting. The goal is calls and inquiries from people who found you on Google.',
  },
  {
    question: 'Do backlinks still matter for real estate SEO?',
    answer:
      'Yes. Google still uses links from other sites as a sign of trust. A post with good links from local and real estate sites will usually outrank a better-written post with none. We focus on relevant links, not volume.',
  },
  {
    question: 'What kind of backlinks do you build?',
    answer:
      'Guest posts on real estate and local sites we check for authority and real traffic, local press, "best agent" lists, and directory profiles. No link farms.',
  },
  {
    question: 'How many blog posts do I need each month?',
    answer:
      'It depends on how competitive your market is and how much your site already ranks for. We set the number in writing after the audit. Consistency matters more than volume.',
  },
  {
    question: 'Who writes the blog posts?',
    answer:
      'Our team writes them for your market, and you approve each one before it goes live. Your local knowledge goes in; we handle research, writing, formatting and linking.',
  },
  {
    question: 'How long does real estate SEO take?',
    answer:
      'Long-tail posts can start picking up impressions within weeks. Eagan Luxury\'s monthly impressions grew about 19 times in the first year. Competitive terms like "[city] real estate agent" take longer and depend on backlinks.',
  },
  {
    question: 'What\'s the difference between SEO and AI SEO?',
    answer:
      'SEO gets your site into Google\'s regular results. AI SEO gets you named inside AI answers from Google\'s AI Overviews, ChatGPT, Gemini and Perplexity. They share a foundation, but AI SEO leans harder on citations and third-party mentions. See our AI SEO services.',
  },
  {
    question: 'Do you guarantee #1 rankings?',
    answer:
      'No. Nobody controls Google\'s rankings, and anyone who promises #1 is guessing. We commit to the work in writing and show you the results in your own Search Console.',
  },
] as const

/** Portfolio sites: same assets as `/real-estate-agent-website-samples` (SEO + design proof). */
export const websiteExamplesForSeo = [
  {
    id: 'legendary-real-estate',
    subheading: 'Wisconsin Realtor of the Year',
    name: 'Legendary Real Estate Services',
    description:
      'Lake Geneva luxury positioning with a site built to match Ritz-level expectations: clear story, fast UX, and search-ready structure.',
    url: 'https://legendaryrealestateservices.com/',
    image: '/images/ClientWebsites/screencapture-legendaryrealestateservices-2026-03-04-03_34_49.png',
    imageRight: true,
  },
  {
    id: 'eagan-luxury',
    subheading: 'Top team · St. Petersburg, FL',
    name: 'Eagan Luxury',
    description:
      'Coastal luxury collective with organic + paid systems behind the brand, built to win high-intent waterfront searches.',
    url: 'https://www.eaganluxury.com/',
    image: '/images/screencapture-eaganluxury-2026-09-04.png',
    imageRight: false,
  },
  {
    id: 'ocean-breeze',
    subheading: 'Luxury waterfront villa · Turks & Caicos',
    name: 'Ocean Breeze',
    description:
      'Single-property storytelling for a $6.5M Chalk Sound estate with cinematic visuals, fast UX, and site structure buyers (and search) can trust before they ever tour.',
    url: 'https://ocean-breeze-one.vercel.app/',
    image: '/images/ClientWebsiteImages/screencapture-ocean-breeze-one-vercel-app-2026-03-29-19_49_50.png',
    imageRight: true,
  },
  {
    id: 'valoria-homes',
    subheading: 'Builder + brokerage',
    name: 'Valoria Homes',
    description:
      'Custom modular story + conversion paths for Midwest families, with design and messaging aligned to how people actually decide.',
    url: 'https://www.valoriahomes.com/',
    image: '/images/ClientWebsites/screencapture-valoriahomes-2026-03-04-03_34_12.png',
    imageRight: false,
  },
] as const

export type SeoWebsiteExampleForCarousel = {
  id: string
  subheading: string
  name: string
  description: string
  url: string
  image: string
  imageRight: boolean
}

export const stakesThree = [
  {
    title: 'Content',
    subtitle: 'Nobody is searching for your homepage.',
    body:
      'Buyers search "is a CDD fee worth it" and "most expensive neighborhoods in St. Pete." If your site never answers those questions, Google sends them to someone whose site does.',
  },
  {
    title: 'Authority',
    subtitle: 'No one links to you.',
    body:
      'Google still treats links from other sites as votes. Zillow and Realtor.com have millions of them. Most agent sites have a link from their brokerage roster and a Facebook page.',
  },
  {
    title: 'Cadence',
    subtitle: 'Three posts in January, nothing by March.',
    body:
      'New posts give Google new pages to rank. A blog that goes quiet stops adding them, and competitors who keep publishing move past you.',
  },
] as const

/** What DMR's SEO service includes — rendered as the deliverables grid. */
export const seoDeliverables = [
  {
    title: 'Keyword map from real searches',
    body: 'We pull the questions buyers and sellers type about your communities, condos, HOAs and price points, then rank them by volume and how hard they are to win.',
  },
  {
    title: 'Community and lifestyle blog posts',
    body: 'Neighborhood guides, "best of" lists, golf and waterfront roundups: the posts that brought Eagan Luxury most of its search traffic.',
  },
  {
    title: 'Buyer and seller explainers',
    body: 'CDD fees, HOA rules, condo ratings, closing costs in your state. Plain answers to the questions that come right before a call.',
  },
  {
    title: 'Internal links that point to money pages',
    body: 'Every post links to your community pages, listings and valuation page, so blog readers turn into leads.',
  },
  {
    title: 'Backlink outreach',
    body: "Guest posts on real estate and local sites we've checked for authority, local press, and pitching your market data to publications.",
  },
  {
    title: 'Directory profiles and citations',
    body: "Consistent name, address and phone across the directories and agent sites Google uses to confirm you're real.",
  },
  {
    title: 'Technical cleanup',
    body: 'Indexing, page speed, schema, redirects and broken links, so nothing blocks the posts from ranking.',
  },
  {
    title: 'Refreshing posts that slip',
    body: 'We watch Search Console for posts losing impressions month over month and update them before the traffic is gone.',
  },
] as const

/** Eagan Luxury top blog posts, Search Console, Dec 1, 2025 to Dec 14, 2026. */
export const eaganBlogPosts = [
  { title: 'Green Parrots of St. Petersburg', href: 'https://www.eaganluxury.com/blog/green-parrots-st-petersburg', impressions: '85,586', clicks: '707', position: '6.0' },
  { title: 'Is a CDD fee in Florida worth it?', href: 'https://www.eaganluxury.com/blog/is-a-cdd-fee-in-florida-worth-it-the-pros-and-cons-of-living-in-a-cdd-community', impressions: '15,418', clicks: '272', position: '6.7' },
  { title: 'How to get out of CDD fees', href: 'https://www.eaganluxury.com/blog/how-to-get-out-of-cdd-fees-understanding-your-options-as-a-florida-property-owner', impressions: '14,216', clicks: '291', position: '5.6' },
  { title: 'Banyan Tree, St. Petersburg', href: 'https://www.eaganluxury.com/blog/banyan-tree-st-petersburg-florida', impressions: '14,166', clicks: '197', position: '6.6' },
  { title: 'Top 8 most expensive neighborhoods in St. Pete', href: 'https://www.eaganluxury.com/blog/top-8-most-expensive-neighborhoods-in-st-petersburg', impressions: '10,350', clicks: '172', position: '4.0' },
] as const

export const eaganBlogResults = [
  'Blog posts made up 78% of the site\'s impressions and 66% of its clicks.',
  'Monthly impressions went from 2,518 to 48,943.',
  'With Google Ads and AI SEO alongside it, Eagan Luxury added $10.47M in Volume in 2026, a 40% increase.',
] as const

export const dmrVsAlternatives = [
  { label: 'Content', dmr: 'Posts built on what your buyers search', other: 'Generic market updates and AI filler' },
  { label: 'Links', dmr: "Outreach to real estate and local sites we've vetted", other: 'Link packages from sites nobody visits' },
  { label: 'Cadence', dmr: 'New posts and links every month', other: 'Busy for a month, quiet for a quarter' },
  { label: 'Reporting', dmr: 'Your Search Console data, post by post', other: 'Ranking reports for keywords nobody searches' },
  { label: 'Fit', dmr: 'SEO, AI SEO, Ads and website under one team', other: 'The SEO vendor blames the web developer' },
] as const

export const processPhases = [
  { title: 'Research', description: 'Pull the keywords, competitor posts and Search Console gaps for your market.' },
  { title: 'Write', description: 'Publish posts you approve, each linked to a community or listing page.' },
  { title: 'Link', description: 'Earn backlinks to the posts and pages that matter most.' },
  { title: 'Refresh', description: 'Track every post and update the ones that start to slip.' },
] as const

export const frameworkPillars = [
  {
    title: 'Blogs that answer real searches',
    body: 'Community guides and explainers that pick up thousands of impressions on their own.',
    image: '/images/EaganCaseStudy/GoogleSearchConsole.png',
    imageAlt: 'Eagan Luxury Google Search Console performance',
  },
  {
    title: 'Backlinks that build authority',
    body: 'Links from local and real estate sites that lift every page on your domain.',
    image: '/images/landing/google-general/03-semrush-ranking.png',
    imageAlt: 'Semrush ranking and visibility report',
  },
  {
    title: 'A site Google can read',
    body: 'Fast pages, clean indexing and schema, so new posts get crawled and ranked quickly.',
    image: '/images/MarquisFarwellGoogleSearchConsole.png',
    imageAlt: 'Organic growth in Google Search Console for Marquis Farwell',
  },
] as const

export const serviceStats = [
  { value: '263,198', label: 'Blog impressions', description: 'Dec 2025 to Dec 2026, Search Console' },
  { value: '19×', label: 'Monthly impressions', description: '2,518 to 48,943' },
  { value: '78%', label: 'Share of impressions from blog posts', description: 'The blog carries the site' },
] as const

/** dmrmedia.org's own blog, Search Console, Jun 16 to Dec 14, 2026. */
export const dmrBlogProof = [
  { term: 'What is SEO in real estate?', result: '15,969 impressions', note: 'Average position 9.' },
  { term: 'Best real estate SEO agencies', result: '12,267 impressions', note: 'Same blog-and-backlink system we run for clients.' },
  { term: 'Local SEO for real estate agents', result: '12,107 impressions', note: 'Same blog-and-backlink system we run for clients.' },
] as const
