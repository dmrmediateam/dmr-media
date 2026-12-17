import type { CaseStudyData } from '@/types/case-study'

/**
 * Eagan Luxury case study, written by Andrew Rohm (Dec 2026).
 * Figures: $10.47M added Volume / 40% (Bill Breaden's Google review and their numbers),
 * 10 of 14 Dolphin Cay condos at 55% more per sq ft (MLS reports and Bill's report),
 * $36.93 per home valuation lead and $5,003 ad spend Dec 1, 2025 to Dec 1, 2026 (Google Ads).
 * Out-of-market buyers: no details beyond signed contracts (Fair Housing).
 */
export const eaganLuxuryData: CaseStudyData = {
  slug: 'eagan-luxury-real-estate',
  client: 'Eagan Luxury Real Estate',
  location: 'St. Petersburg, Florida',
  market: 'Tampa Bay / St. Petersburg',
  status: 'Ongoing',
  seo: {
    title: 'Eagan Luxury: $10.47M More in Volume, a 40% Increase | DMR Media',
    description:
      'How DMR Media rebuilt Eagan Luxury\'s 4 websites into one, ran Google Ads on $5,003 for the year, and made Debi Eagan the #1 Realtor in Dolphin Cay on AI search. Result: $10.47M more in Volume, a 40% increase.',
    canonical: 'https://www.dmrmedia.org/case-study/eagan-luxury-real-estate',
    ogImage: '/images/EaganCaseStudy/website-hero.png',
    datePublished: '2025-12-17',
    dateModified: '2026-12-11',
  },
  hero: {
    backgroundImage: '/images/EaganCaseStudy/debi-eagan-hero.jpg',
    imageAlt: 'Eagan Luxury Real Estate website homepage, built by DMR Media, St. Petersburg Florida',
    subtitle: 'Realtor adds $10.47M in Volume, a 40% increase.',
  },
  metrics: [
    { number: '$10.47M', label: 'Added Volume', context: 'A 40% increase in 2026' },
    { number: '10 of 14', label: 'Dolphin Cay Condos', context: 'Sold by Debi in 2026 (MLS)' },
    { number: '#1', label: 'Realtor in Dolphin Cay', context: 'Google AI, ChatGPT & Perplexity' },
    { number: '$36.93', label: 'Per Valuation Lead', context: 'Google Ads' },
    { number: '$5,003', label: 'Ad Spend', context: 'Dec 2025 to Dec 2026' },
  ],
  reviews: [
    {
      text: '2026 was a transition year for us on the conversion to DMR Media. We have zero complaints. Our Eagan Luxury Real Estate revenue was up almost 40% along with a like increase in GCI. Andrew and his team are always there when we need them and continuously help drive business up and costs down. It was a great decision to make the leap to DMR',
      author: 'William Breaden',
      role: 'Eagan Luxury · Google review',
      image: null,
    },
  ],
  sections: [
    {
      id: 'overview',
      eyebrow: 'High-level overview',
      headline: 'From 4 scattered websites to the #1 Realtor in Dolphin Cay',
      body: [
        `Debi & Bill with Eagan Luxury (Keller Williams) started working with DMR Media at the end of 2025. They had one major problem: their online presence was scattered and unsophisticated. Debi sells luxury & retirement condos in St. Petersburg, FL and was looking to dominate Dolphin Cay, Bacopa Bay & Tierra Verde.`,
        `The first thing we implemented was a Website rebuild. The first step was to consolidate the 4 websites they had into one: Dolphin Cay Real Estate, Bacopa Bay Real Estate, Tierra Verde Real Estate and their personal Eagan Luxury Website. We rebuilt all the websites into their main Eagan Luxury Website with Specialized Pages for each of the communities in a layered rollout (read more below).`,
        `Once the website was complete, we needed to turn that website into a sales machine. For this we used our CANS framework (Catch, Amplify, Nurture &amp; Service) to start generating leads &amp; getting deals. The 2 core pillars of this framework are <a href="/google-ads-management">Google Ads (PPC)</a> and <a href="/ai-seo-optimization">AI Search Engine Optimization (AI SEO)</a>.`,
        `The Google Ads (PPC) was simple, find high converting keywords for buyers and pay for them to hit the website. The design of the website was to be so informative that buyers wouldn't dare look elsewhere. Bill (Debi's Husband) was already testing keywords so we had data to work with and already knew some winning keywords (read more below).`,
        `The most impactful part of their Volume was AI Search Engine Optimization (AI SEO). We implemented a Citation &amp; Listicle Strategy which as of late 2025 and early 2026 was ahead of the curve. Within 3 months Debi was ranked #1 Realtor in Dolphin Cay in AI search and is routinely cited in AI Overviews for top Condo Agent in St. Petersburg (read more below).`,
        `As of the end of 2026, Debi sold 10 of the 14 Dolphin Cay condos that sold, for 55% more per square foot than the other agents, and is consistently Ranked #1 Realtor in Dolphin Cay not only by volume but by all AI Overviews.`,
        `Going into 2027, we are doubling down on what's working for Debi and getting her cited in more AI results for "Best Real Estate Agent" as well as starting to use Local Service Ads (LSAs) as a second paid advertising strategy and running aggressive retargeting campaigns to her sphere of influence to build a Brand (read more below).`,
      ],
    },
    {
      id: 'the-problem',
      eyebrow: 'The problem',
      headline: '4 websites that were just sitting there',
      body: [
        `Before DMR, Debi and Bill were working with a local agency that had built them 4 separate websites. The websites were static and just sitting there, they weren't bringing in clients. On top of that Bill was running Google Ads himself on one broad match keyword, "St. Pete Homes for Sale", which is the same search every agent and portal in St. Pete is going after. Debi didn't need more websites, she needed one website that made her the name buyers find when they search Dolphin Cay, Bacopa Bay or Tierra Verde.`,
      ],
    },
    {
      id: 'website-rebuild',
      eyebrow: 'Website rebuild',
      headline: 'One website, rolled out one community at a time',
      body: [
        `The first step was consolidating the 4 websites into their main Eagan Luxury Website (<a href="https://www.eaganluxury.com/" target="_blank" rel="noopener noreferrer">eaganluxury.com</a>). We didn't move everything at once. We did Dolphin Cay first, then Bacopa Bay, then Tierra Verde with 301 redirects spaced 2 weeks apart each to prevent any SEO disruption. The new website launched December 17th, 2025.`,
        `Each community got its own Specialized Page built with the same goal as the rest of the website, to be so informative that buyers wouldn't dare look elsewhere.`,
      ],
      screenshots: [
        {
          src: '/images/EaganCaseStudy/website-hero.png',
          alt: 'Eagan Luxury Real Estate website hero, eaganluxury.com, built by DMR Media',
          caption: 'eaganluxury.com. Click to view the full page.',
          href: '/images/screencapture-eaganluxury-2026-09-04.png',
        },
      ],
    },
    {
      id: 'paid-advertising',
      eyebrow: 'Paid advertising',
      headline: '$5,003 in ad spend for the whole year',
      body: [
        `Bill was already testing keywords so we had data to work with, but he was only running broad match for "St. Pete Homes for Sale". We niched down to each community with its own campaign for Dolphin Cay, Bacopa Bay and Tierra Verde, each sending buyers to that community's page on the website. For sellers we ran home valuation campaigns, which brought in home valuation leads at $36.93 per lead.`,
        `Over the 12 months from December 1st, 2025 to December 1st, 2026 the total ad spend was $5,003, which brought in 96,710 impressions and 3,424 clicks at $1.46 per click. We kept the ad spend as low as possible to let Organic do the heavy lifting.`,
        `Note we tuned down Paid Advertising between August &amp; October as they were already super busy from the AI SEO.`,
      ],
      screenshots: [
        {
          src: '/images/EaganCaseStudy/google-ads-overview-2026.png',
          alt: 'Google Ads campaign overview for Eagan Luxury, December 1, 2025 to December 1, 2026: 96,710 impressions, $5,003.39 cost, $1.46 average CPC, 3,424 clicks',
          caption: 'Google Ads, Dec 1, 2025 to Dec 1, 2026: $5,003 in ad spend.',
        },
        {
          src: '/images/landing/google-ads/eagan-verified-search-ads.webp',
          alt: 'Google Ads Transparency Center showing verified search ads for eaganluxury.com',
          caption: 'Verified ads for eaganluxury.com in Google\'s Ads Transparency Center.',
        },
      ],
    },
    {
      id: 'ai-seo',
      eyebrow: 'AI SEO and blog posts',
      headline: '#1 Realtor in Dolphin Cay on Google AI, ChatGPT & Perplexity',
      body: [
        `AI SEO was the most impactful part of their Volume. We implemented a Citation &amp; Listicle Strategy, which was a minimum of 100 citations per month along with listicle outreach to get Debi named on the "best agent" lists that AI tools pull from. On top of that we wrote Condo Ranking System Blogs for Florida condo buyers, like our post on the <a href="https://www.eaganluxury.com/blog/fcca-rating-florida-condo-buyers" target="_blank" rel="noopener noreferrer">FCCA rating for Florida condos</a>, and we now dominate the keywords on this.`,
        `Within 3 months Debi was ranked #1 Realtor in Dolphin Cay in AI search. If you ask Google's AI Overview, ChatGPT or Perplexity who the best realtor in Dolphin Cay is, all 3 name Debi (see the <a href="https://chatgpt.com/share/6b1c234b-26e4-83e9-9d40-9e8fafa1899c" target="_blank" rel="noopener noreferrer">ChatGPT proof link</a> and <a href="https://www.perplexity.ai/session/5f0d5ae9-8625-4baf-9bf2-ebaf6eb6d365" target="_blank" rel="noopener noreferrer">Perplexity proof link</a>). The AI SEO also turned into deals, it brought in 2 out of market buyers who signed contracts with Debi.`,
      ],
      screenshots: [
        {
          src: '/images/EaganCaseStudy/chatgpt-dolphin-cay.png',
          alt: 'ChatGPT answering "Best Realtor in Dolphin Cay St Petersburg" with Deborah (Debi) Eagan of Keller Williams St. Pete Realty as its first choice',
          caption: 'ChatGPT. Click to see the live answer.',
          link: 'https://chatgpt.com/share/6b1c234b-26e4-83e9-9d40-9e8fafa1899c',
        },
        {
          src: '/images/EaganCaseStudy/perplexity-dolphin-cay.png',
          alt: 'Perplexity answering "Best Realtor in Dolphin Cay St Petersburg" with Debi Eagan of Keller Williams Realty St. Petersburg as the strongest local track record',
          caption: 'Perplexity. Click to see the live answer.',
          link: 'https://www.perplexity.ai/session/5f0d5ae9-8625-4baf-9bf2-ebaf6eb6d365',
        },
        {
          src: '/images/seo/eagan-google-ai-overview-dolphin-cay.webp',
          alt: 'Google AI Overview naming Deborah Eagan of Eagan Luxury as the best realtor in Dolphin Cay, St. Petersburg',
          caption: 'Google AI Overview',
        },
        {
          src: '/images/EaganCaseStudy/semrush-ai-st-pete.png',
          alt: 'Semrush AI tracking: Gemini names Eagan Luxury first for "Real Estate Agents in St. Petersburg, FL", citing eaganluxury.com',
          caption: 'Semrush: Gemini names Eagan Luxury first for "Real Estate Agents in St. Petersburg, FL"',
        },
      ],
    },
    {
      id: 'results',
      eyebrow: 'The results',
      headline: '$10.47M more in Volume, a 40% increase',
      body: [
        `By the end of 2026 Eagan Luxury added $10.47M in Volume, a 40% increase. Debi sold 10 of the 14 Dolphin Cay condos that sold, for 55% more per square foot than the other agents (according to the MLS reports), and is ranked #1 Realtor in Dolphin Cay on Google's AI Overview, ChatGPT and Perplexity. The home valuation leads came in at $36.93 per lead and the AI SEO brought in 2 out of market buyers who signed contracts.`,
      ],
    },
    {
      id: 'whats-next',
      eyebrow: 'What we are working on now',
      headline: 'Going into 2027',
      body: [
        `Going into 2027, we are doubling down on what's working for Debi. The Catch part of the CANS framework is working, so now we are focused on Amplify. We are getting her cited in more AI results for "Best Real Estate Agent", not just Dolphin Cay. We launched retargeting to her sphere of influence in December 2026 at $20 per day so everyone who already knows Debi keeps seeing her and we build the Brand. We are also starting Local Service Ads (LSAs) as a second paid advertising strategy with a weekly budget of $100.`,
      ],
    },
  ],
}

/**
 * Social proof shown at the bottom of the page: the video and every review.
 * `avatar` is the reviewer's profile photo from Google/Trustpilot; without one the
 * card shows their initials (Bill has no Trustpilot photo; Trustpilot shows "WB").
 */
export const eaganSocialProof: {
  videoId: string
  reviews: Array<{ author: string; initials: string; avatar?: string; source: 'Google' | 'Trustpilot'; date?: string; title?: string; text: string }>
} = {
  videoId: 'UtuLcLjSsG0',
  reviews: [
    {
      author: 'William Breaden',
      initials: 'WB',
      avatar: '/images/EaganCaseStudy/bill-breaden-google.png',
      source: 'Google',
      text: '2026 was a transition year for us on the conversion to DMR Media. We have zero complaints. Our Eagan Luxury Real Estate revenue was up almost 40% along with a like increase in GCI. Andrew and his team are always there when we need them and continuously help drive business up and costs down. It was a great decision to make the leap to DMR',
    },
    {
      author: 'Deborah Eagan',
      initials: 'DE',
      avatar: '/images/EaganCaseStudy/debi-eagan-google.png',
      source: 'Google',
      text: "We couldn't be more grateful to be working with Andrew Rohm and DMR Media. We have a fabulous website and the best ongoing marketing support staff. They are always there when we need them and continuously come up with new creative ideas on marketing. The results are in our number.",
    },
    {
      author: 'William Breaden',
      initials: 'WB',
      source: 'Trustpilot',
      date: 'Dec 9, 2025',
      title: 'New Real Estate Website coordination',
      text: 'Andrew was great to work with on setting up new Real Estate website and getting everything linked and functional. He was always willing to listen and help guide us through the process to get what we considered to be the best outcome. We highly recommend him.',
    },
  ],
}
