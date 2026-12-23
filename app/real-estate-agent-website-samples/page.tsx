import Image from 'next/image';
import type { Metadata } from 'next';
import ClientLogosSlider from '@/components/ClientLogosSlider';
import WebsiteSamplesGuides from '@/components/website-samples/WebsiteSamplesGuides';
import SEOWrapper from '@/components/SEOWrapper';
import AwardBadgeRow from '@/components/AwardBadgeRow';
import { ALEXA_DEVANEY_BADGES, DESIGNRUSH_NOMINEE_BADGE, type AwardBadge } from '@/lib/award-badges';
import { metadataFromRegistry } from '@/lib/content-registry';
import { buildRealEstatePortfolioSamplesGraph } from '@/lib/real-estate-portfolio-schema';

const BASE_URL = 'https://www.dmrmedia.org';

type WebsiteSample = {
  id: string
  subheading: string
  name: string
  description: string
  url: string
  image: string
  imageRight: boolean
  awardBadges?: readonly AwardBadge[]
}

export const metadata: Metadata = {
  ...metadataFromRegistry('/real-estate-agent-website-samples'),
  keywords: [
    'real estate agent website examples',
    'real estate website examples',
    'real estate website templates',
    'best realtor websites',
    'real estate website design',
    'luxury real estate websites',
    'agent websites',
  ],
};

const WEBSITE_SAMPLES: WebsiteSample[] = [
  {
    id: 'alexa-devaney',
    subheading: 'North County San Diego · The Oppenheim Group',
    name: 'Alexa Devaney | The Oppenheim Group',
    description:
      'Alexa Devaney has sold homes across North County San Diego for more than ten years and is raising her family in the same neighborhoods she represents, from Encinitas and Carlsbad to Oceanside and Fallbrook. Her site pairs The Oppenheim Group brand with a family-first story, live home search, and community guides. It was nominated for a DesignRush Design Award in October 2026 and is an Awwwards nominee.',
    url: 'https://www.alexadevaney.com/',
    image: '/images/ClientWebsiteImages/screencapture-alexadevaney-2026-10-08.jpg',
    imageRight: false,
    awardBadges: ALEXA_DEVANEY_BADGES,
  },
  {
    id: 'legendary-real-estate',
    subheading: 'Wisconsin Realtor of Year 2025',
    name: 'Legendary Real Estate Services',
    description:
      'Chris and Jade lead a boutique Lake Geneva team that strives to be the Ritz-Carlton of real estate—fewer hands, higher standards, fiercely committed. They serve the Geneva Lakes area with upscale service, clear communication, and flawless execution, guiding clients through Lake Geneva, Fontana, Salem, Burlington, Elkhorn, Delavan, and surrounding communities.',
    url: 'https://legendaryrealestateservices.com/',
    image: '/images/ClientWebsites/screencapture-legendaryrealestateservices-2026-03-04-03_34_49.png',
    imageRight: true,
  },
  {
    id: 'eagan-luxury',
    subheading: 'Top 5 Individual Agent in Northern Florida Region for KW',
    name: 'Eagan Luxury',
    description:
      'Deborah Eagan and William Breaden represent the coast\'s most luxurious residences from St. Petersburg to the Gulf Beaches. With $252M in sales since 2013, 38 curated enclaves, and 13 years in the county, their waterfront collective delivers gallery-grade marketing and bespoke negotiations for every shoreline property.',
    url: 'https://www.eaganluxury.com/',
    image: '/images/screencapture-eaganluxury-2026-09-04.png',
    imageRight: false,
  },
  {
    id: 'carole-tierney',
    subheading: 'Naples Waterfront & Golf Community Luxury',
    name: 'Carole Tierney | Coldwell Banker Realty',
    description:
      'Carole Tierney is a Luxury Property Specialist (CLHMS, CNHS) with Coldwell Banker Realty in Naples, Florida, marketing waterfront and golf-community homes for the buyer who expects exceptional. Her career began in 1984 in project sales and development, rising to Director of Resort Sales over a portfolio of 160 resorts — four decades of luxury experience behind every listing. The site was nominated for a DesignRush Design Award in September 2026.',
    url: 'https://www.caroletierney.com/',
    image: '/images/ClientWebsiteImages/screencapture-caroletierney-2026-09-04.png',
    imageRight: true,
    awardBadges: [DESIGNRUSH_NOMINEE_BADGE],
  },
  {
    id: 'the-florio-team',
    subheading: 'Central Florida · RE/MAX Town & Country Realty',
    name: 'The Florio Team | RE/MAX Town & Country Realty',
    description:
      'Dominick Florio leads a 17-agent team at RE/MAX Town & Country Realty, serving buyers, sellers, and investors across Orange, Seminole, Lake, Volusia, and Osceola Counties. With 600+ closed deals and 204 transactions in 2025, the team runs a site built for volume: home search in the hero, a home value tool, featured communities, and seven languages. The site was nominated for a DesignRush Design Award.',
    url: 'https://www.theflorioteam.com/',
    image: '/images/ClientWebsiteImages/screencapture-theflorioteam-2026-12-22.jpg',
    imageRight: true,
    awardBadges: [DESIGNRUSH_NOMINEE_BADGE],
  },
  {
    id: 'melissa-tindall',
    subheading: 'Sun Valley & Ketchum, Idaho · Berkshire Hathaway HomeServices',
    name: 'Melissa Tindall | Berkshire Hathaway HomeServices Sun Valley Properties',
    description:
      'Melissa Tindall is a Sun Valley real estate advisor with more than a decade in residential real estate and over $700 million in career sales. She lives in Sun Valley and is raising her family there. Her site opens on an interactive map of the Wood River Valley, from Ketchum and Sun Valley to Hailey, Bellevue, and Stanley, with live home search and dedicated pages for buyers, sellers, and referring agents.',
    url: 'https://www.melissainsunvalley.com/',
    image: '/images/ClientWebsiteImages/screencapture-melissainsunvalley-2026-12-22.jpg',
    imageRight: false,
  },
  {
    id: 'mike-meucci',
    subheading: 'Wood River Valley, Idaho · Engel & Völkers Sun Valley',
    name: 'Mike Meucci | Engel & Völkers Sun Valley',
    description:
      'Mike Meucci sells homes across Sun Valley, Ketchum, Hailey, Bellevue, and Stanley with Engel & Völkers Sun Valley. His site sounds the way he works: straight answers, local knowledge, and a call back the same day. The hero moves through the valley season by season, followed by featured listings, live MLS search, and a guide to each town.',
    url: 'https://www.sunvalleyskihouse.com/',
    image: '/images/ClientWebsiteImages/screencapture-sunvalleyskihouse-2026-12-22.jpg',
    imageRight: true,
  },
  {
    id: 'valoria-homes',
    subheading: 'New Age Home Builder & Realtors',
    name: 'Valoria Homes',
    description:
      'Valoria builds custom modular homes for Midwestern families who value durability, efficiency, and craftsmanship. The trusted way to build—quality craftsmanship, structural strength, and lasting value. Jade\'s mission: make the process easy, connect families with trusted builders, and deliver dream homes without the stress.',
    url: 'https://www.valoriahomes.com/',
    image: '/images/ClientWebsites/screencapture-valoriahomes-2026-03-04-03_34_12.png',
    imageRight: false,
  },
];

const PROPERTY_WEBSITES: WebsiteSample[] = [
  {
    id: 'ocean-breeze',
    subheading: 'Luxury Waterfront Villa · Turks & Caicos',
    name: 'Ocean Breeze',
    description:
      'A $6.5M newly built waterfront estate in Chalk Sound, Turks & Caicos. 6,000 sq ft of cinematic indoor-outdoor living — private dock, rooftop infinity pool, and uninterrupted turquoise views from every room. A single-property site built to match the caliber of the listing.',
    url: 'https://ocean-breeze-one.vercel.app/',
    image: '/images/ClientWebsiteImages/screencapture-ocean-breeze-one-vercel-app-2026-03-29-19_49_50.png',
    imageRight: false,
  },
  {
    id: 'obsidian-denver',
    subheading: 'Modern Urban Home · Sloan\'s Lake, Denver CO',
    name: 'Obsidian Denver',
    description:
      '3227 W 20th Ave — a $1.05M modern half-duplex in Denver\'s Sloan\'s Lake neighborhood. Three levels of considered design with rooftop city views, chef\'s kitchen, and no HOA. A dedicated property site that puts the architecture front and center for serious buyers.',
    url: 'https://obsidian-denver.vercel.app/3227-w-20th-ave-denver-co-80211',
    image: '/images/ClientWebsiteImages/screencapture-obsidiandenver-3227-w-20th-ave-denver-co-80211-2026-03-29-19_50_09.png',
    imageRight: true,
  },
];

const PORTFOLIO_JSON_LD = buildRealEstatePortfolioSamplesGraph(
  BASE_URL,
  WEBSITE_SAMPLES,
  PROPERTY_WEBSITES,
);

function hostOf(url: string) {
  return new URL(url).hostname.replace(/^www\./, '');
}

/** One portfolio entry: screenshot in a browser-window frame, copy underneath. */
function SampleCard({
  sample,
  index,
  total,
  altSuffix,
}: {
  sample: WebsiteSample
  index: number
  total: number
  altSuffix: string
}) {
  const number = String(index + 1).padStart(2, '0');
  const count = String(total).padStart(2, '0');
  return (
    <article className="group relative flex flex-col">
      <div className="relative">
        <a
          href={sample.url}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="block overflow-hidden rounded-xl border border-[var(--color-ink-200)] bg-white shadow-[0_1px_2px_rgba(15,15,15,0.04),0_18px_40px_-24px_rgba(15,15,15,0.28)] transition-[transform,box-shadow] duration-500 ease-out group-hover:-translate-y-1 group-hover:shadow-[0_1px_2px_rgba(15,15,15,0.05),0_28px_56px_-24px_rgba(15,15,15,0.36)]"
        >
          <div className="flex items-center gap-3 border-b border-[var(--color-ink-200)] bg-[var(--color-ink-100)] px-4 py-2.5">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-ink-200)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-ink-200)]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-ink-200)]" />
            </span>
            <span className="min-w-0 flex-1 truncate rounded-md bg-white px-3 py-1 text-center text-[11px] tracking-wide text-[var(--color-ink-400)]">
              {hostOf(sample.url)}
            </span>
          </div>
          <div className="relative aspect-[3/2] bg-[var(--color-ink-200)]">
            <Image
              src={sample.image}
              alt={`${sample.name} — ${altSuffix}`}
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </a>
        {sample.awardBadges?.length ? (
          <AwardBadgeRow
            badges={sample.awardBadges}
            className="pointer-events-none absolute -right-2 -top-6 z-20 sm:-right-4 sm:-top-8"
            imgClassName="h-20 drop-shadow-[0_10px_24px_rgba(15,15,15,0.28)] sm:h-24 lg:h-28"
          />
        ) : null}
      </div>

      <div className="mt-7 flex flex-1 flex-col border-t border-[var(--color-off-black)] pt-5">
        <div className="flex items-baseline justify-between gap-6">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[var(--color-ink-400)] font-serif">
            {sample.subheading}
          </p>
          <p className="shrink-0 text-[11px] tracking-[0.18em] text-[var(--color-ink-400)] font-serif tabular-nums" aria-hidden>
            {number} / {count}
          </p>
        </div>
        <h3 className="mt-3 text-2xl sm:text-[1.75rem] font-serif font-light text-[var(--color-off-black)] tracking-tight leading-[1.2]">
          {sample.name}
        </h3>
        <p className="mt-4 text-[15px] text-[var(--color-ink-300)] font-serif leading-[1.7]">
          {sample.description}
        </p>
        <a
          href={sample.url}
          target="_blank"
          rel="nofollow noopener noreferrer"
          className="mt-6 inline-flex w-fit items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[var(--color-off-black)] font-serif transition-opacity hover:opacity-60"
        >
          Visit site
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>
      </div>
    </article>
  );
}

export default function RealEstateAgentWebsiteSamplesPage() {
  return (
    <SEOWrapper
      slug="/real-estate-agent-website-samples"
      includePageJsonLd={false}
      includeBreadcrumbJsonLd={false}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PORTFOLIO_JSON_LD) }}
      />
      <div className="min-h-screen bg-white">
        {/* Hero with background video */}
        <section className="relative min-h-[90vh] lg:min-h-[95vh] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <video
              src="/videos/aerial-view-of-luxury-california-home-2026-01-21-12-58-30-utc.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className="absolute inset-0 z-[1]"
              style={{
                background:
                  'linear-gradient(180deg, rgba(15,15,15,0.5) 0%, rgba(15,15,15,0.3) 40%, rgba(250,250,249,0.2) 70%, rgba(250,250,249,1) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 w-full pt-24 pb-20 flex justify-center">
            <div className="container-max">
              <div className="max-w-4xl mx-auto text-center">
                <span className="uppercase tracking-[0.2em] text-sm sm:text-base text-white font-serif block mb-6 [text-shadow:0_2px_8px_rgba(0,0,0,0.9),0_4px_16px_rgba(0,0,0,0.7)]">
                  Real Estate Agent Website Examples
                </span>
                <h1 className="portfolio-schema-hero-h1 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-light !text-white leading-[1.08] tracking-tight mb-6 [text-shadow:0_2px_8px_rgba(0,0,0,0.9),0_4px_24px_rgba(0,0,0,0.8)]">
                  Distinguished Real Estate Website Designs.
                </h1>
                <p className="portfolio-schema-hero-summary text-xl sm:text-2xl md:text-3xl font-serif text-white leading-relaxed max-w-2xl mx-auto [text-shadow:0_2px_8px_rgba(0,0,0,0.9),0_4px_16px_rgba(0,0,0,0.7)]">
                  Websites that continue to earn 5-stars since 2022 from top agents, teams, and brokers.
                </p>
              </div>
            </div>
          </div>
        </section>

        <ClientLogosSlider />

        {/* Agent & team websites: two-column gallery of browser-framed screenshots */}
        <section className="py-16 md:py-24 bg-white">
          <div className="container-max">
            <div className="mb-14 flex flex-col gap-4 md:mb-20 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-[var(--color-ink-400)] font-serif mb-2">Agent & Team Websites</p>
                <h2 className="text-2xl sm:text-3xl font-serif font-light text-[var(--color-off-black)] tracking-tight">Custom websites for agents, teams & brokers.</h2>
              </div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[var(--color-ink-400)] font-serif">
                {WEBSITE_SAMPLES.length} live sites
              </p>
            </div>
            <div className="grid grid-cols-1 gap-x-10 gap-y-20 lg:grid-cols-2 lg:gap-x-14 lg:gap-y-24">
              {WEBSITE_SAMPLES.map((sample, i) => (
                <SampleCard
                  key={sample.id}
                  sample={sample}
                  index={i}
                  total={WEBSITE_SAMPLES.length}
                  altSuffix="real estate agent website example"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Single-property Websites */}
        <section className="py-16 md:py-24 bg-[var(--color-ink-100)]">
          <div className="container-max">
            <div className="mb-14 md:mb-20">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[var(--color-ink-400)] font-serif mb-2">Single-property Websites</p>
              <h2 className="text-2xl sm:text-3xl font-serif font-light text-[var(--color-off-black)] tracking-tight">Dedicated sites built for individual listings.</h2>
            </div>
            <div className="grid grid-cols-1 gap-x-10 gap-y-20 lg:grid-cols-2 lg:gap-x-14">
              {PROPERTY_WEBSITES.map((sample, i) => (
                <SampleCard
                  key={sample.id}
                  sample={sample}
                  index={i}
                  total={PROPERTY_WEBSITES.length}
                  altSuffix="single-property website example"
                />
              ))}
            </div>
          </div>
        </section>

        <WebsiteSamplesGuides />
      </div>
    </SEOWrapper>
  );
}
