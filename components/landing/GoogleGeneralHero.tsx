import type { ReactNode } from 'react'
import LandingApplicationForm from '@/components/landing/LandingApplicationForm'
import type { ChannelLandingConfig } from '@/lib/landing/channel-landing-types'

type Props = {
  config: Pick<
    ChannelLandingConfig,
    | 'formName'
    | 'formConfig'
    | 'heroTitleSegments'
    | 'heroTitle'
    | 'heroTitleEmphasis'
    | 'heroIntro'
    | 'heroIntroSegments'
    | 'heroIntroParagraphs'
    | 'heroIntroShort'
    | 'partnerStatsEyebrow'
    | 'partnerStats'
  >
  /** Optional visual under the hero copy: above the form on phones, beside it on desktop. */
  visual?: ReactNode
  /** Less top padding, for pages with no fixed header above the hero. */
  compactTop?: boolean
}

function HeroTitle({
  heroTitleSegments,
  heroTitle,
  heroTitleEmphasis,
}: Pick<Props['config'], 'heroTitleSegments' | 'heroTitle' | 'heroTitleEmphasis'>) {
  if (heroTitleSegments) {
    return (
      <>
        {heroTitleSegments.map((segment, i) =>
          segment.italic ? (
            <em key={i} className="italic">
              {segment.text}
            </em>
          ) : (
            <span key={i}>{segment.text}</span>
          )
        )}
      </>
    )
  }
  if (heroTitle) return heroTitle
  return (
    <>
      The Last Real Estate Marketing <em className="italic">{heroTitleEmphasis}</em> You&apos;ll Ever Need.
    </>
  )
}

function HeroIntro({ config }: { config: Props['config'] }) {
  const { heroIntroParagraphs, heroIntroSegments, heroIntro } = config

  if (heroIntroParagraphs?.length) {
    const paragraph = heroIntroParagraphs[0]
    return (
      <p className="gg-hero-intro">
        {paragraph.map((segment, i) =>
          segment.italic ? (
            <strong key={i} className="gg-hero-emphasis">
              {segment.text}
            </strong>
          ) : (
            <span key={i}>{segment.text}</span>
          )
        )}
      </p>
    )
  }

  if (heroIntroSegments) {
    return (
      <p className="gg-hero-intro">
        {heroIntroSegments.map((segment, i) =>
          segment.italic ? (
            <em key={i} className="italic">
              {segment.text}
            </em>
          ) : (
            <span key={i}>{segment.text}</span>
          )
        )}
      </p>
    )
  }

  if (!heroIntro) return null
  return <p className="gg-hero-intro">{heroIntro}</p>
}

function HeroPartnerStats({
  partnerStats,
  partnerStatsEyebrow,
  className = '',
}: Pick<Props['config'], 'partnerStats' | 'partnerStatsEyebrow'> & { className?: string }) {
  if (!partnerStats.length) return null

  return (
    <div className={`gg-hero-partners border-t border-[var(--color-ink-200)] ${className}`}>
      {partnerStatsEyebrow ? <p className="gg-eyebrow">{partnerStatsEyebrow}</p> : null}
      <ul className="gg-hero-stats list-none p-0" aria-label="Client results">
        {partnerStats.map((item) => (
          <li key={item} className="flex gap-3">
            <span
              className="gg-hero-stat-bullet shrink-0 rounded-full bg-[var(--color-off-black)]"
              aria-hidden
            />
            <p className="gg-hero-stat">{item}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Phones: the proof points sit below the form, so they get their own card instead of the hero-column styling. */
function MobilePartnerStats({
  partnerStats,
  partnerStatsEyebrow,
}: Pick<Props['config'], 'partnerStats' | 'partnerStatsEyebrow'>) {
  if (!partnerStats.length) return null

  return (
    <div className="rounded-2xl border border-[var(--color-ink-200)] bg-white px-5 py-4 shadow-[0_1px_0_rgba(15,15,15,0.04)] lg:hidden">
      {partnerStatsEyebrow ? <p className="gg-eyebrow !text-[11px]">{partnerStatsEyebrow}</p> : null}
      <ul className="mt-2 list-none divide-y divide-[var(--color-ink-200)] p-0" aria-label="Client results">
        {partnerStats.map((item) => (
          <li key={item} className="flex items-start gap-3 py-3">
            <span
              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-off-black)] text-[10px] leading-none !text-white"
              aria-hidden
            >
              ✓
            </span>
            <span className="font-sans text-[15px] leading-snug !text-[var(--color-off-black)]">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function GoogleGeneralHero({ config, visual, compactTop = false }: Props) {
  const { formName, formConfig } = config

  return (
    <section
      id="top"
      className="gg-hero-conversion scroll-mt-6 border-b border-[var(--color-ink-200)]"
      aria-labelledby="channel-landing-hero-title"
    >
      <div className={`container-max px-4 pb-12 sm:px-6 sm:pb-20 lg:pb-24 ${compactTop ? 'pt-10 sm:pt-16' : 'pt-20 sm:pt-28'}`}>
        <div className="gg-hero-grid grid items-start gap-8 sm:gap-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-16 xl:gap-20">
          <div className="gg-hero-copy flex flex-col justify-center lg:col-start-1 lg:row-start-1 lg:max-w-xl xl:max-w-none">
            <p className="gg-hero-trust-line">
              <span className="gg-hero-trust-copy">
                <span className="gg-hero-badge-stars" aria-hidden>
                  ★★★★★
                </span>
                5 stars on Trustpilot &amp; Google
              </span>
              <img
                src="/images/landing/google-general/client-headshots.png?v=20260525"
                alt=""
                width={194}
                height={109}
                className="gg-hero-trust-headshots"
                decoding="async"
              />
            </p>

            <h1
              id="channel-landing-hero-title"
              className="gg-display gg-hero-title font-light tracking-tight"
            >
              <HeroTitle
                heroTitleSegments={config.heroTitleSegments}
                heroTitle={config.heroTitle}
                heroTitleEmphasis={config.heroTitleEmphasis}
              />
            </h1>

            {config.heroIntroShort ? (
              <>
                <p className="gg-hero-intro lg:hidden">{config.heroIntroShort}</p>
                <div className="hidden lg:block">
                  <HeroIntro config={config} />
                </div>
              </>
            ) : (
              <HeroIntro config={config} />
            )}
            <HeroPartnerStats
              partnerStats={config.partnerStats}
              partnerStatsEyebrow={config.partnerStatsEyebrow}
              className="hidden lg:block"
            />
          </div>

          {visual ? <div className="min-w-0 lg:col-start-1 lg:row-start-2">{visual}</div> : null}

          <div className={`gg-hero-form-col ${visual ? 'lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start' : ''}`}>
            <div className="gg-hero-form-shell">
              <LandingApplicationForm formName={formName} formConfig={formConfig} variant="conversion" />
            </div>
          </div>

          <MobilePartnerStats partnerStats={config.partnerStats} partnerStatsEyebrow={config.partnerStatsEyebrow} />
        </div>
      </div>
    </section>
  )
}
