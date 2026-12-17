/** Shared copy & structured data for `/ai-seo-optimization` (server + client).
 *
 * Focus: getting agents named and cited in AI answers (Google AI Overviews / AI Mode,
 * ChatGPT, Gemini, Perplexity). Google's regular results live on `/seo-optimization`.
 *
 * Eagan Luxury figures come from the published case study
 * (`data/case-studies/eagan-luxury-real-estate.ts`) and the Dec 10, 2026 planning call
 * ("best condo agent St. Petersburg" top result in Gemini and ChatGPT).
 * "80 of 90 AI answers" = DMR citation research, ops meeting Dec 3, 2026.
 * dmrmedia.org prompt-style queries: Search Console, Sep 16 to Dec 14, 2026.
 */

export const FAQ_ITEMS = [
  {
    question: 'What is AI SEO for real estate?',
    answer:
      'AI SEO for real estate is the work of getting your name and website into answers from AI tools like Google\'s AI Overviews, AI Mode, ChatGPT, Gemini and Perplexity. For agents that means being named when someone asks "who\'s the best realtor in [area]?"',
  },
  {
    question: 'How is AI SEO different from regular SEO?',
    answer:
      "Regular SEO gets your pages ranked in Google's list of results. AI SEO gets you mentioned inside the answer itself. AI tools lean heavily on outside sources such as directories, reviews and \"best of\" lists, so more of the work happens off your website.",
  },
  {
    question: "How do you get cited in Google's AI Overviews?",
    answer:
      "Give Google consistent, trusted sources that agree about you: a complete Google Business Profile, reviews, citations on agent directories, mentions on \"best agent\" lists, and clear answers on your own site. That's how Debi Eagan got named in the AI Overview for Dolphin Cay.",
  },
  {
    question: 'Is AI SEO the same as GEO or AEO?',
    answer:
      'Mostly, yes. Generative engine optimization (GEO) and answer engine optimization (AEO) are other names for the same goal: showing up inside AI answers.',
  },
  {
    question: 'How long does AI SEO take?',
    answer:
      'Eagan Luxury reached #1 in Dolphin Cay in about three months. Results depend on your market, your reviews and how many citations you already have.',
  },
  {
    question: 'Can you guarantee ChatGPT will recommend me?',
    answer:
      'No. Nobody controls what AI tools say. We control the inputs they rely on, and we show you the prompts and screenshots every month so you can see what changed.',
  },
  {
    question: 'What are AI citations?',
    answer:
      'A citation is a source an AI tool points to when it answers, or a listing of your name and details on a directory or agent site. More consistent citations make AI more confident naming you.',
  },
  {
    question: 'Do I still need regular SEO?',
    answer:
      'Yes. AI tools often pull from pages that already rank on Google. Most agents get the best results running both. See our SEO for real estate page.',
  },
] as const

export const stakesThree = [
  {
    title: 'The shortlist',
    subtitle: "AI names a few agents. The rest don't exist.",
    body:
      "An AI answer names a handful of agents. If you're not one of them, the buyer has no page two to scroll to.",
  },
  {
    title: 'The sources',
    subtitle: 'AI trusts what others say about you.',
    body:
      'AI tools pull from Google Business Profiles, review sites, agent directories and "best agent" lists. In our own research, Google Business Profiles were cited in 80 of 90 AI answers about top agents. The next closest source showed up in 46.',
  },
  {
    title: 'The blind spot',
    subtitle: "Search Console can't tell you.",
    body:
      "There's no report that says whether ChatGPT recommended you today. Most agents have never checked.",
  },
] as const

export const aiSeoDeliverables = [
  {
    title: 'AI visibility audit',
    body: 'We run the prompts buyers and sellers use ("best realtor in…", "top condo agent…") through Google AI Overviews, AI Mode, ChatGPT, Gemini and Perplexity, and record who gets named.',
  },
  {
    title: 'Citation building',
    body: 'Profiles on the directories and agent sites AI tools pull from. For Eagan Luxury that meant at least 100 new citations a month.',
  },
  {
    title: '"Best agent" list outreach',
    body: 'Getting you onto the listicles and roundups AI tools quote when they name top agents.',
  },
  {
    title: 'Google Business Profile and reviews',
    body: 'The single most-cited source in our research. Categories, services, photos, posts and a review plan.',
  },
  {
    title: 'ChatGPT business listing',
    body: 'Claiming and filling out your business profile in ChatGPT, including your active listings.',
  },
  {
    title: 'Answer-first content',
    body: "Posts that give AI a clear, quotable answer, like Eagan Luxury's guide to the FCCA rating for Florida condos.",
  },
  {
    title: 'Entity and schema cleanup',
    body: 'The same name, brokerage, license and contact details everywhere, plus structured data that tells AI exactly who you are.',
  },
  {
    title: 'Monthly AI rank tracking',
    body: 'We re-run your prompts every month and report which AI tools name you, where, and which sources they cite.',
  },
] as const

export const aiScreenshots = [
  {
    src: '/images/seo/eagan-google-ai-overview-dolphin-cay.webp',
    width: 2000,
    height: 1210,
    alt: 'Google AI Overview naming Deborah Eagan of Eagan Luxury as the best realtor in Dolphin Cay, St. Petersburg',
    caption: 'Google AI Overview',
  },
  {
    src: '/images/EaganCaseStudy/chatgpt-dolphin-cay.png',
    width: 1596,
    height: 1214,
    alt: 'ChatGPT answering "Best Realtor in Dolphin Cay St Petersburg" with Deborah (Debi) Eagan as its first choice',
    caption: 'ChatGPT. Open the live answer.',
    link: 'https://chatgpt.com/share/6b1c234b-26e4-83e9-9d40-9e8fafa1899c',
  },
  {
    src: '/images/EaganCaseStudy/perplexity-dolphin-cay.png',
    width: 1510,
    height: 908,
    alt: 'Perplexity answering "Best Realtor in Dolphin Cay St Petersburg" with Debi Eagan as the strongest local track record',
    caption: 'Perplexity. Open the live answer.',
    link: 'https://www.perplexity.ai/session/5f0d5ae9-8625-4baf-9bf2-ebaf6eb6d365',
  },
  {
    src: '/images/EaganCaseStudy/semrush-ai-st-pete.png',
    width: 2042,
    height: 1342,
    alt: 'Semrush AI tracking: Gemini names Eagan Luxury first for "Real Estate Agents in St. Petersburg, FL"',
    caption: 'Semrush: Gemini names Eagan Luxury first for "Real Estate Agents in St. Petersburg, FL"',
  },
] as const

export const dmrVsAlternatives = [
  { label: 'Starting point', dmr: 'Real prompts from your market, run on 5 AI tools', other: 'A generic "AI readiness score"' },
  { label: 'Work', dmr: 'Citations, listicles, GBP and answer content', other: 'Rewriting your site with AI text' },
  { label: 'Proof', dmr: 'Screenshots and live share links', other: 'Visibility charts with no prompts behind them' },
  { label: 'Niche', dmr: 'Real estate agents only, Fair Housing aware', other: 'Every industry, one playbook' },
  { label: 'Fit', dmr: 'AI SEO, SEO, Ads and website under one team', other: 'AI SEO bolted onto an old SEO retainer' },
] as const

export const frameworkPillars = [
  {
    title: 'Mentions',
    body: 'Citations, reviews and "best agent" lists. AI repeats what many trusted sources agree on.',
    image: '/images/EaganCaseStudy/semrush-ai-st-pete.png',
    imageAlt: 'Semrush AI tracking for Eagan Luxury',
  },
  {
    title: 'Clear answers',
    body: 'Content AI can quote word for word: community facts, condo ratings, fees, prices.',
    image: '/images/EaganCaseStudy/perplexity-dolphin-cay.png',
    imageAlt: 'Perplexity answer naming Debi Eagan',
  },
  {
    title: 'A clean identity',
    body: 'One name, one brokerage, one set of contact details everywhere, so AI knows the Debi Eagan on an agent directory is the Debi Eagan on Google.',
    image: '/images/EaganCaseStudy/chatgpt-dolphin-cay.png',
    imageAlt: 'ChatGPT answer naming Debi Eagan',
  },
] as const

export const processPhases = [
  { title: 'Prompt audit', description: "Run your market's prompts across 5 AI tools and record who gets named." },
  { title: 'Fix your identity', description: 'Google Business Profile, ChatGPT listing, schema and consistent details everywhere.' },
  { title: 'Build mentions', description: 'Citations every month, plus outreach to "best agent" lists.' },
  { title: 'Publish answers', description: 'Posts that give AI a clear fact to quote.' },
  { title: 'Re-prompt monthly', description: "Track who's named, what's cited, and what to do next." },
] as const

export const serviceStats = [
  { value: '#1', label: 'Realtor in Dolphin Cay', description: 'Google AI, ChatGPT and Perplexity' },
  { value: '3 months', label: 'From start to #1', description: 'AI search' },
  { value: '2', label: 'Out-of-market buyers under contract', description: 'Found Debi through AI search' },
] as const
